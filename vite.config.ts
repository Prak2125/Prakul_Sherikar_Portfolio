import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// @ts-ignore Node built-ins are available to Vite, but this project omits @types/node.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
// @ts-ignore Node built-ins are available to Vite, but this project omits @types/node.
import { resolve } from 'node:path'
import type { Plugin } from 'vite'
import { getCanonicalUrl, pageMetadata, SITE_BASE_PATH } from './src/seo'

const nativeCadFilename = 'dDYN0005_SteeringKnuckleRight_REV04_V02_Machinable Version C+.SLDPRT'

function blockNativeCadRequests(): Plugin {
  const middleware = (req: unknown, res: unknown, next: (error?: unknown) => void) => {
    let requestedPath = ''
    try {
      requestedPath = decodeURIComponent(((req as { url?: string }).url ?? '').split('?')[0])
    } catch {
      next()
      return
    }

    if (requestedPath === `/${nativeCadFilename}`) {
      const response = res as { statusCode: number; end: (body?: string) => void }
      response.statusCode = 404
      response.end('Not found')
      return
    }

    next()
  }

  return {
    name: 'block-native-cad-download',
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    },
  }
}

function excludeNativeCadFromBuild(): Plugin {
  let outputDirectory = ''
  return {
    name: 'exclude-native-cad-from-build-output',
    apply: 'build',
    configResolved(config) {
      outputDirectory = resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      if (outputDirectory) {
        await rm(resolve(outputDirectory, nativeCadFilename), { force: true })
      }
    },
  }
}

function escapeHtml(value: string): string {
  const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
  return value.replace(/[&<>"']/g, (character) => entities[character])
}

function withPageMetadata(html: string, page: (typeof pageMetadata)[number]): string {
  const description = `<meta name="description" content="${escapeHtml(page.description)}" />`
  const canonical = `<link rel="canonical" href="${getCanonicalUrl(page.path)}" />`
  return html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(page.title)}</title>`)
    .replace(/<meta\s+name="description"[^>]*\/?\s*>/i, description)
    .replace(/<link\s+rel="canonical"[^>]*\/?\s*>/i, canonical)
}

function emitStaticRoutePages(): Plugin {
  let outputDirectory = ''
  return {
    name: 'emit-static-route-pages',
    apply: 'build',
    configResolved(config) {
      outputDirectory = resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      const indexPage = resolve(outputDirectory, 'index.html')
      const indexHtml = await readFile(indexPage, 'utf8')
      const publicRoutes = pageMetadata.filter((page) => page.path !== '/')
      await Promise.all(publicRoutes.map(async (page) => {
        const routeDirectory = resolve(outputDirectory, page.path.replace(/^\//, ''))
        await mkdir(routeDirectory, { recursive: true })
        await writeFile(resolve(routeDirectory, 'index.html'), withPageMetadata(indexHtml, page))
      }))
      const notFoundHtml = indexHtml
        .replace(/<title>[\s\S]*?<\/title>/i, '<title>Page not found | Prakul Sherikar</title>')
        .replace(/<meta\s+name="description"[^>]*\/?\s*>/i, '<meta name="description" content="This page is not available in Prakul Sherikar’s portfolio." />')
        .replace(/\s*<link\s+rel="canonical"[^>]*\/?\s*>/i, '')
      await writeFile(resolve(outputDirectory, '404.html'), notFoundHtml)
    },
  }
}

export default defineConfig(({ command }) => ({
  base: command === 'build' ? SITE_BASE_PATH : '/',
  plugins: [react(), blockNativeCadRequests(), excludeNativeCadFromBuild(), emitStaticRoutePages()],
}))
