export const PRODUCTION_ORIGIN = 'https://prak2125.github.io'
export const SITE_BASE_PATH = '/Prakul_Sherikar_Portfolio/'

export interface PageMetadata {
  path: string
  title: string
  description: string
}

export const pageMetadata: PageMetadata[] = [
  {
    path: '/',
    title: 'Prakul Sherikar | Mechanical Engineering Portfolio',
    description: 'Mechanical engineering portfolio of Prakul Sherikar, a UT Austin student working on vehicle design, thermal systems, robotics, and hands-on engineering.',
  },
  {
    path: '/projects',
    title: 'Engineering Projects | Prakul Sherikar',
    description: 'Selected mechanical engineering projects by Prakul Sherikar: Baja SAE, cold-plate CFD, sim-racing wheel design, and robotics.',
  },
  {
    path: '/projects/baja-upright',
    title: 'Longhorn Baja SAE | Prakul Sherikar',
    description: 'Front-upright design and development for Longhorn Baja SAE, including the completed CNC-machined upright and welded backup work.',
  },
  {
    path: '/projects/baja-upright/cnc-upright',
    title: 'CNC-Machined Baja Upright | Prakul Sherikar',
    description: 'A CNC-machined 6061-T6 Baja front upright designed by Prakul Sherikar, with FEA iterations, bearing interfaces, and installed vehicle hardware.',
  },
  {
    path: '/projects/baja-upright/welded-upright',
    title: 'Welded Baja Upright Development | Prakul Sherikar',
    description: 'Ongoing welded Baja upright development covering steering clearance, lateral load transfer, spindle sizing, bearing assessment, and fabrication planning.',
  },
  {
    path: '/projects/baja-upright/portal-upright',
    title: 'Portal Upright Research | Prakul Sherikar',
    description: 'A separate portal-upright research track in the Longhorn Baja SAE portfolio of Prakul Sherikar.',
  },
  {
    path: '/projects/cold-plate',
    title: 'Liquid Cold Plate CFD Analysis | Prakul Sherikar',
    description: 'Simulation-based liquid cold-plate channel optimization comparing thermal resistance and pressure drop at a 150 W heat input.',
  },
  {
    path: '/projects/sim-wheel',
    title: 'Custom Sim-Racing Steering Wheel | Prakul Sherikar',
    description: 'A Porsche 963-inspired sim-racing steering wheel designed and 3D printed by Prakul Sherikar, with ergonomic refinement planned for V2.',
  },
  {
    path: '/projects/chessbot',
    title: 'IEEE RAS Chessbot | Prakul Sherikar',
    description: 'Mechanical design contributions to an IEEE RAS chess-playing robot, including a CoreXY gantry and electromagnet handling components.',
  },
  {
    path: '/resume',
    title: 'Résumé | Prakul Sherikar',
    description: 'Résumé of Prakul Sherikar, a mechanical engineering student at the University of Texas at Austin.',
  },
  {
    path: '/contact',
    title: 'Contact Prakul Sherikar',
    description: 'Contact Prakul Sherikar about mechanical engineering internships and opportunities in design, analysis, and manufacturing.',
  },
]

export function getPageMetadata(path: string): PageMetadata | undefined {
  return pageMetadata.find((page) => page.path === path)
}

export function getCanonicalUrl(path: string): string {
  const pagePath = path === '/' ? '' : `${path.replace(/^\/+|\/+$/g, '')}/`
  return `${PRODUCTION_ORIGIN}${SITE_BASE_PATH}${pagePath}`
}
