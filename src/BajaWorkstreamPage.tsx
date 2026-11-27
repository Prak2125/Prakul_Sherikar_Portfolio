import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { PageLayout } from './components/PageLayout'
import { OnThisPage, type PageSectionLink } from './components/OnThisPage'
import { projectDetails } from './data/projectDetails'
import { CncUprightContent } from './CncUprightContent'
import { sitePath } from './sitePath'

const links = [
  { label: 'CNC-Machined Upright', href: '/projects/baja-upright/cnc-upright' },
  { label: 'Welded Upright', href: '/projects/baja-upright/welded-upright' },
  { label: 'Portal Upright Research', href: '/projects/baja-upright/portal-upright' },
]

const weldedSections: PageSectionLink[] = [
  { id: 'welded-overview', label: 'Overview & my contribution' },
  { id: 'welded-packaging', label: 'Packaging & steering clearance' },
  { id: 'welded-load-transfer', label: 'Cornering loads & load transfer' },
  { id: 'welded-spindle-selection', label: 'Spindle diameter selection' },
  { id: 'welded-bearing-analysis', label: 'Bearing assessment' },
  { id: 'welded-manufacturing', label: 'Manufacturing approach' },
  { id: 'welded-next-steps', label: 'Next steps' },
]

interface BajaWorkstreamPageProps {
  workstream: 'cnc-upright' | 'welded-upright' | 'portal-upright'
}

function WorkstreamNavigation({ current }: { current: BajaWorkstreamPageProps['workstream'] }) {
  return (
    <nav className="baja-workstream-nav" aria-label="Baja project pages">
      {links.map((link) => <a href={sitePath(link.href)} aria-current={link.href.endsWith(current) ? 'page' : undefined} key={link.href}>{link.label}</a>)}
    </nav>
  )
}

function ExpandableImage({ src, alt, title, width, height, kind = 'calculation', className }: { src: string; alt: string; title: string; width?: number; height?: number; kind?: 'calculation' | 'photo'; className?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const itemName = kind === 'photo' ? 'photo' : 'calculation'
  return (
    <>
      <button className={`welded-calculation-figure__image-button${className ? ` ${className}` : ''}`} type="button" aria-label={`Enlarge ${itemName}: ${title}`} onClick={() => dialogRef.current?.showModal()}>
        <img src={src} alt={alt} loading="lazy" width={width} height={height} />
        <span>Click to enlarge</span>
      </button>
      <dialog ref={dialogRef} className="welded-calculation-dialog" aria-label={`Enlarged ${itemName}: ${title}`}>
        <div className="welded-calculation-dialog__bar"><strong>{title}</strong><button type="button" onClick={() => dialogRef.current?.close()}>Close image</button></div>
        <img src={src} alt={alt} width={width} height={height} />
      </dialog>
    </>
  )
}

function CalculationFigure({ src, alt, title, width, height, kind = 'calculation', className, showCaption = true }: { src: string; alt: string; title: string; width?: number; height?: number; kind?: 'calculation' | 'photo'; className?: string; showCaption?: boolean }) {
  return (
    <figure className={`welded-calculation-figure${className ? ` ${className}` : ''}`}>
      <ExpandableImage src={src} alt={alt} title={title} width={width} height={height} kind={kind} />
      {showCaption && <figcaption>{title}</figcaption>}
    </figure>
  )
}

interface EvidenceSlide {
  selectorLabel: string
  title: string
  src: string
  alt: string
  width: number
  height: number
  explanation: ReactNode
}

function ManualEvidenceSlideshow({ id, label, slides }: { id: string; label: string; slides: EvidenceSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeSlide = slides[activeIndex]
  const selectSlide = (index: number) => setActiveIndex(Math.max(0, Math.min(slides.length - 1, index)))
  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    selectSlide(activeIndex + (event.key === 'ArrowRight' ? 1 : -1))
  }

  return (
    <section id={id} className="manual-evidence-slideshow" role="region" aria-roledescription="carousel" aria-label={label} tabIndex={0} aria-keyshortcuts="ArrowLeft ArrowRight" onKeyDown={handleKeyDown}>
      <div className="manual-evidence-slideshow__selectors" role="group" aria-label={`Choose ${label} slide`}>
        {slides.map((slide, index) => <button type="button" key={slide.title} aria-pressed={activeIndex === index} onClick={() => selectSlide(index)}>{slide.selectorLabel}</button>)}
      </div>
      <div className="manual-evidence-slideshow__content" aria-live="off">
        <div className="manual-evidence-slideshow__media">
          <CalculationFigure src={activeSlide.src} alt={activeSlide.alt} title={activeSlide.title} width={activeSlide.width} height={activeSlide.height} showCaption={false} />
        </div>
        <div className="manual-evidence-slideshow__details">
          <h3>{activeSlide.title}</h3>
          <div className="manual-evidence-slideshow__explanation">{activeSlide.explanation}</div>
        </div>
      </div>
      <div className="manual-evidence-slideshow__controls">
        <button type="button" onClick={() => selectSlide(activeIndex - 1)} disabled={activeIndex === 0} aria-label={`Previous ${label} slide`}>← Previous</button>
        <span aria-live="off">{activeIndex + 1} of {slides.length}</span>
        <button type="button" onClick={() => selectSlide(activeIndex + 1)} disabled={activeIndex === slides.length - 1} aria-label={`Next ${label} slide`}>Next →</button>
      </div>
      <p className="manual-evidence-slideshow__announcement" aria-live="polite" aria-atomic="true">{label}: {activeSlide.title}, slide {activeIndex + 1} of {slides.length}.</p>
    </section>
  )
}

function WeldedUprightContent() {
  const detail = projectDetails['baja-upright'].bajaUpright!
  return (
    <div className="case-study-with-nav welded-case-study">
      <OnThisPage sections={weldedSections} showCurrentInSummary />
      <article className="welded-case-study__article">
        <section id="welded-overview" className="baja-detail-section" aria-labelledby="welded-summary-title">
          <span className="eyebrow">BACKUP UPRIGHT / IN DEVELOPMENT</span>
          <h2 id="welded-summary-title">01 — Overview &amp; my contribution</h2>
          <div className="welded-overview-grid">
            <p className="baja-detail-copy">I am developing a spindle-based welded backup for the Baja front corner. The design connects the wheel end to the suspension, steering, and brakes, using a different bearing arrangement and fabrication approach from the CNC upright. My work includes CAD development, cornering load-transfer calculations, and spindle diameter comparisons.</p>
            <figure className="welded-current-cad">
              <img src={sitePath('/assets/projects/baja-welded/current-welded-upright-cad.png')} alt="Current welded upright CAD concept shown in a front three-quarter view" width={495} height={760} loading="lazy" />
              <figcaption>Current welded-upright CAD iteration.</figcaption>
            </figure>
          </div>
        </section>

        <section id="welded-packaging" className="baja-detail-section" aria-labelledby="welded-packaging-title">
          <span className="eyebrow">DESIGN CONSTRAINT / CLEARANCE</span>
          <h2 id="welded-packaging-title">02 — Packaging &amp; steering clearance</h2>
          <h3 className="welded-case-study__subheading">Changing the bearing orientation</h3>
          <p className="baja-detail-copy">During the previous season, the spherical bearings interfered with the upright’s upper C-arm and limited available steering clearance. For the current design cycle, the team is changing to a vertical spherical-bearing mounting arrangement to address that packaging conflict. The design-stage geometry indicates a theoretical maximum steering angle of 46°; this has not been physically demonstrated or checked across the full suspension-travel envelope.</p>
        </section>

        <section id="welded-load-transfer" className="baja-detail-section welded-load-transfer-chapter" aria-labelledby="welded-load-transfer-title">
          <span className="eyebrow">WELDED UPRIGHT / CURRENT LOAD-DEVELOPMENT EXAMPLE</span>
          <h2 id="welded-load-transfer-title">03 — Cornering loads &amp; load transfer</h2>
          <h3 className="welded-load-transfer-title">Refining the front lateral load-transfer estimate</h3>
          <p className="welded-bearing-assessment__lead">I refined the welded upright’s cornering-load estimate using Milliken &amp; Milliken’s <cite>Race Car Vehicle Dynamics</cite> (printed p. 288), separating elastic, roll-center, and unsprung contributions. I applied the method to a simplified steady-state cornering case on flat ground at 0.45g lateral acceleration.</p>

          <div className="welded-current-transfer-result">
            <span className="micro-label">FRONT TIRE LOAD CHANGE</span>
            <strong>≈ 271 N</strong>
            <p>This corresponds to an approximately 271 N increase at the outside front tire and an equal decrease at the inside tire under the stated assumptions.</p>
          </div>

          <div className="welded-load-transfer-layout">
            <table className="welded-assumption-table welded-load-transfer-inputs"><tbody>
              <tr><th scope="row">Vehicle weight</th><td>≈ 2,669 N</td></tr>
              <tr><th scope="row">Static front / rear distribution</th><td>40 / 60</td></tr>
              <tr><th scope="row">Road / maneuver</th><td>Flat ground; steady-state cornering</td></tr>
              <tr><th scope="row">Friction coefficient, μ</th><td>0.45</td></tr>
              <tr><th scope="row">Lateral acceleration, A<sub>y</sub> = a<sub>y</sub>/g</th><td>0.45</td></tr>
            </tbody></table>
            <p className="welded-load-transfer-note">The worksheet uses the simplified grip-limit assumption A<sub>y</sub> = μ. This is a result for the stated case, not measured loading or a universal maximum.</p>
          </div>

          <div className="welded-rcvd-equation-block">
            <span className="micro-label">FRONT-AXLE LOAD TRANSFER · RCVD METHOD</span>
            <div className="welded-rcvd-equation" role="math" aria-label="Delta W sub F equals open parenthesis P sub K H sub s W sub s plus W sub sF z sub RF plus W sub uF z sub uF close parenthesis times A sub y over t sub F">
              ΔW<sub>F</sub> = <span className="welded-equation-fraction"><span>(P<sub>K</sub> H<sub>s</sub> W<sub>s</sub> + W<sub>sF</sub> z<sub>RF</sub> + W<sub>uF</sub> z<sub>uF</sub>) A<sub>y</sub></span><span>t<sub>F</sub></span></span>
            </div>
            <div className="welded-transfer-contributions">
              <p><strong>Elastic:</strong> sprung-mass roll resisted by suspension roll stiffness.</p>
              <p><strong>Geometric:</strong> load transfer associated with front roll-center height.</p>
              <p><strong>Unsprung:</strong> transfer from front unsprung weight acting at its center-of-gravity height.</p>
            </div>
            <p className="welded-equation-interpretation">The RCVD axle equation gives the left–right wheel-load difference. The expression shown is half that difference: <span>(W<sub>L</sub> − W<sub>R</sub>)<sub>F</sub> = 2ΔW<sub>F</sub></span>. The reported 271 N is already the one-side transfer and is not halved again.</p>
            <details className="welded-equation-terms">
              <summary>Equation terms</summary>
              <dl>
                <div><dt>ΔW<sub>F</sub></dt><dd>Load change at one front tire: increase at the outside and equal decrease at the inside.</dd></div>
                <div><dt>P<sub>K</sub></dt><dd>Front share of the sprung-mass elastic roll-moment transfer from the roll-stiffness distribution used in the worksheet; it is not the static front weight fraction.</dd></div>
                <div><dt>H<sub>s</sub>, W<sub>s</sub></dt><dd>Sprung-mass center-of-gravity height above the roll axis, and total sprung weight.</dd></div>
                <div><dt>W<sub>sF</sub>, z<sub>RF</sub></dt><dd>Front sprung weight and the front roll-center height used in the calculation.</dd></div>
                <div><dt>W<sub>uF</sub>, z<sub>uF</sub></dt><dd>Front unsprung weight and its center-of-gravity height used in the calculation.</dd></div>
                <div><dt>A<sub>y</sub>, t<sub>F</sub></dt><dd>Lateral acceleration divided by g, and front track width.</dd></div>
              </dl>
            </details>
          </div>

          <a className="text-link welded-current-calculation-link" href={sitePath('/Baja%20max%20lateral%20load%20transfer%20calcs.pdf')} target="_blank" rel="noreferrer">Open the lateral load-transfer calculation sheet <span aria-hidden="true">↗</span></a>
          <ManualEvidenceSlideshow id="welded-rcvd-slideshow" label="RCVD derivation" slides={[
            { selectorLabel: '01 Inputs & stiffness', title: 'Inputs & roll stiffness', src: sitePath('/rcvd-inputs-roll-stiffness.png'), alt: 'Handwritten RCVD calculation showing the cornering inputs and front roll-stiffness fraction calculation.', width: 2250, height: 1030, explanation: <p>The sheet records the vehicle and grip inputs and the roll-stiffness calculation used to develop the front load-transfer estimate.</p> },
            { selectorLabel: '02 Transfer contributions', title: 'Elastic, geometric & unsprung contributions', src: sitePath('/rcvd-load-transfer-contributions.png'), alt: 'Handwritten RCVD calculation separating elastic, geometric roll-center, and unsprung contributions and showing the combined front result.', width: 1635, height: 680, explanation: <p>The three contributions combine to approximately 271 N transferred from the inside front tire to the outside front tire. This is already the one-side transfer; the axle left-right wheel-load difference is twice that amount.</p> },
          ]} />
        </section>

        <section id="welded-spindle-selection" className="baja-detail-section welded-spindle-selection" aria-labelledby="welded-spindle-selection-title">
          <span className="eyebrow">SPINDLE SIZING / COMPARATIVE CALCULATION</span>
          <h2 id="welded-spindle-selection-title">04 — Spindle diameter selection</h2>
          <h3 className="welded-case-study__subheading">20 mm vs. 35 mm</h3>
          <p className="baja-detail-copy">Following last year’s reported fracture of the 20 mm 6061-T6 hub shaft, I evaluated increasing the spindle bearing-seat diameter to 35 mm. The team identified fatigue as the likely failure mechanism, consistent with an informal assessment by a UT materials professor. The larger diameter is intended to improve fatigue resistance; the final Grade 5 titanium spindle will also require consideration of overhang, shoulder geometry, surface finish, and repeated loading.</p>
          <figure className="welded-fracture-figure" aria-labelledby="welded-fracture-caption">
            <div className="welded-fracture-figure__images">
              <div className="welded-fracture-figure__view"><ExpandableImage kind="photo" src={sitePath('/hub-shaft-fracture-hub-view.jpg')} alt="Reported hub-shaft fracture viewed from the hub side." title="Hub-side view" width={1206} height={1040} /></div>
              <div className="welded-fracture-figure__view"><ExpandableImage kind="photo" src={sitePath('/hub-shaft-fracture-bearing-view.jpg')} alt="Reported hub-shaft fracture viewed from the bearing side." title="Bearing-side view" width={720} height={610} /></div>
            </div>
            <figcaption id="welded-fracture-caption" className="welded-fracture-figure__caption"><span>Hub-shaft fracture · hub-side view</span><span>Hub-shaft fracture · bearing-side view</span></figcaption>
          </figure>

          <div className="welded-spindle-metrics" aria-label="20 mm to 35 mm solid spindle comparison">
            <article><strong>81.3%</strong><span>lower nominal bending stress</span></article>
            <article><strong>89.3%</strong><span>lower bending deflection</span></article>
            <article><strong>3.06×</strong><span>section mass</span></article>
          </div>
          <p className="welded-spindle-selection__assumptions">These geometry-only comparisons use solid, uniform circular sections with equal length, loading, and support conditions. Deflection assumes equal F, L, and E; mass assumes equal length and density. They do not predict the complete aluminum-to-titanium redesign.</p>
          <ManualEvidenceSlideshow id="welded-spindle-slideshow" label="Spindle hand calculations" slides={[
            { selectorLabel: '01 Stress', title: 'Nominal bending stress', src: sitePath('/spindle-bending-stress-comparison.png'), alt: 'Handwritten nominal bending stress calculation comparing the 20 mm and 35 mm solid shaft sections.', width: 1122, height: 780, explanation: <p>The 35 mm solid circular section has <strong>81.3% lower nominal bending stress</strong> than the 20 mm section under equal bending moment.</p> },
            { selectorLabel: '02 Deflection', title: 'Bending deflection', src: sitePath('/spindle-deflection-comparison.png'), alt: 'Handwritten comparison of 20 mm and 35 mm shaft deflection ratios, showing a displayed ratio of 0.1066.', width: 1416, height: 780, explanation: <><p>The displayed ratio is 0.1066, corresponding to <strong>89.3% lower deflection</strong> for the 35 mm section under equal F, L, E, and support conditions.</p><p className="welded-spindle-formula"><span aria-label="delta equals F L cubed over 3 E I">δ = FL<sup>3</sup>/(3EI)</span>, so <span aria-label="delta is proportional to one over I">δ ∝ 1/I</span> when F, L, and E are constant. The common factor cancels in the ratio; <strong>δ = 1/I is not a dimensional equality.</strong></p><p>The source image’s handwritten concluding percentage reads 84.337%, which does not match the displayed ratio.</p></> },
            { selectorLabel: '03 Mass', title: 'Section mass', src: sitePath('/spindle-mass-comparison.png'), alt: 'Handwritten mass comparison for the 20 mm and 35 mm solid circular sections, showing a ratio of 3.0625.', width: 1326, height: 516, explanation: <p>The 35 mm solid section has <strong>3.06× the section mass</strong> at equal length and density.</p> },
          ]} />
        </section>

        <section id="welded-bearing-analysis" className="baja-detail-section welded-bearing-assessment" aria-labelledby="welded-bearing-title">
          <span className="eyebrow">BEARING ANALYSIS / IN PROGRESS</span>
          <h2 id="welded-bearing-title">05 — Bearing assessment</h2>
          <p className="baja-detail-copy">Bearing reactions and rating-life calculations are being updated using the revised 0.45g cornering inputs. The 51-hour service-life requirement remains the design target.</p>
          <p className="welded-bearing-assessment__limit">The hand calculations check arithmetic for their stated assumptions; they do not validate the physical load model. Bearing-life results and agreement between the hand method and SimPro Quick remain unreported.</p>
          <details className="welded-earlier-calculation">
            <summary>Earlier bearing calculation · 0.75g case</summary>
            <div className="welded-supporting-evidence__content">
              <p className="welded-earlier-calculation__intro">This earlier worksheet used a simplified steady-state cornering case to estimate outside-front tire loading and preliminary bearing-row reactions. Its results remain specific to its original assumptions and are separate from the revised 0.45g estimate.</p>
              <div className="welded-calculation-row">
                <CalculationFigure src={sitePath('/assets/projects/baja-welded/cornering-assumptions-tire-loads.png')} alt="Original handwritten steady-state cornering calculations, including lateral acceleration, tire loads, and a free-body diagram." title="Cornering assumptions and tire loads" />
                <div className="welded-calculation-copy">
                  <h3>Cornering assumptions and tire loads</h3>
                  <table className="welded-assumption-table"><tbody>
                    <tr><th scope="row">Road / maneuver</th><td>Flat ground; steady-state cornering</td></tr>
                    <tr><th scope="row">Lateral acceleration</th><td>0.75g</td></tr>
                    <tr><th scope="row">Front / rear static split</th><td>40 / 60</td></tr>
                    <tr><th scope="row">Front share of lateral transfer</th><td>40%</td></tr>
                    <tr><th scope="row">Total vehicle weight</th><td>2,670 N</td></tr>
                    <tr><th scope="row">CG height / track</th><td>0.74631 m / 1.1335 m</td></tr>
                  </tbody></table>
                </div>
              </div>
              <div className="welded-calculation-row welded-calculation-row--bearing">
                <CalculationFigure src={sitePath('/assets/projects/baja-welded/bearing-reactions-life-requirement.png')} alt="Original handwritten bearing-load equations, bearing-row reactions, and the 51-hour service-life requirement." title="Bearing reactions and life requirement" />
                <div className="welded-bearing-assessment__results welded-bearing-assessment__results-copy">
                  <h3>Bearing reactions and life requirement</h3>
                  <p>The sheet lists <strong>R<sub>s</sub> = 0.2921 m, a = b = 0.018 m, and l = 0.036 m.</strong> NTN’s <em>Hub Bearings</em> guide (pp. 08–09) defines the effective-radius and pressure-cone symbols, but does not establish the numeric dimensions for the selected bearing. The worksheet does not identify the bearing model or map each value to a catalog page.</p>
                  <div className="welded-bearing-assessment__hand-results" aria-label="Earlier hand-calculated row reactions and service-life requirement">
                    <div><span>Outer-row radial reaction, F<sub>ro</sub></span><strong>5,928.29 N</strong></div>
                    <div><span>Inner-row radial reaction, F<sub>ri</sub></span><strong>6,989.68 N</strong></div>
                    <div><span>Service-life requirement</span><strong>51 h</strong></div>
                  </div>
                  <p>These are transcribed hand results, not a predicted bearing life. The revised bearing assessment is in progress.</p>
                </div>
              </div>
              <a className="text-link" href={sitePath('/Baja%20Calculations%20(2).pdf')} target="_blank" rel="noreferrer">Open the original handwritten bearing calculation PDF <span aria-hidden="true">↗</span></a>
            </div>
          </details>
        </section>

        <section id="welded-manufacturing" className="baja-detail-section" aria-labelledby="welded-manufacturing-title">
          <span className="eyebrow">FABRICATION CONCEPT</span>
          <h2 id="welded-manufacturing-title">06 — Manufacturing approach</h2>
          <p className="baja-detail-copy">The welded backup concept uses 1/8-inch sheet metal around a spindle. Fabrication is planned around available in-house equipment. Spindle or bearing-interface machining may be outsourced because of dimensional requirements; the in-house versus external manufacturing split is not finalized.</p>
        </section>

        <section id="welded-next-steps" className="baja-detail-section" aria-labelledby="welded-next-steps-title">
          <span className="eyebrow">OPEN WORK</span>
          <h2 id="welded-next-steps-title">07 — Next steps</h2>
          <div className="welded-focus-summary"><p><span className="micro-label">CURRENT FOCUS</span><strong>Calculating upright loads and preparing the ANSYS model.</strong></p><p><span className="micro-label">NEXT</span><strong>Define boundary conditions, assess mesh convergence, and use the results to guide geometry revisions.</strong></p></div>
          <p className="welded-next-steps">Preliminary vertical-load estimate: {detail.preliminaryLoad}. Structural and bearing-capacity calculations remain in progress.</p>
        </section>
      </article>
    </div>
  )
}

function PortalUprightContent() {
  return <p className="baja-detail-copy">A separate portal-upright research track.</p>
}

function BajaWorkstreamPage({ workstream }: BajaWorkstreamPageProps) {
  const isCnc = workstream === 'cnc-upright'
  const isWelded = workstream === 'welded-upright'
  const title = isCnc ? 'CNC-Machined Upright' : isWelded ? 'Welded Upright' : 'Portal Upright Research'
  const summary = isCnc
    ? 'I designed and delivered CNC hardware installed on the vehicle, incorporating separate lower control-arm and brake-caliper FEA iterations and manufacturing feedback.'
    : isWelded
      ? 'I am developing a spindle-based welded backup with vertical spherical-bearing mounting.'
      : 'A separate portal-upright research track.'

  return (
    <PageLayout page="projects">
      <main id="main" className={`baja-workstream-page section-wrap${isCnc ? ' baja-workstream-page--cnc' : ''}`}>
        <nav className="breadcrumbs" aria-label="Breadcrumb"><a href={sitePath('/')}>Home</a><span aria-hidden="true">/</span><a href={sitePath('/projects')}>Projects</a><span aria-hidden="true">/</span><a href={sitePath('/projects/baja-upright')}>Longhorn Baja SAE</a><span aria-hidden="true">/</span><span aria-current="page">{title}</span></nav>
        <header className="baja-workstream-hero">
          <div className="baja-workstream-hero__meta"><span className="eyebrow">LONGHORN BAJA SAE / PROJECT 0{isCnc ? '1' : isWelded ? '2' : '3'}</span>{isCnc ? <span className="baja-state">Manufactured &amp; installed</span> : <span className={`baja-state${isWelded ? ' baja-state--ongoing' : ' baja-state--planned'}`}>{isWelded ? 'In development' : 'Planned'}</span>}{isCnc && <span className="baja-workstream-hero__outcome">Baja SAE Ohio 2026</span>}</div>
          <h1>{title}</h1><p>{summary}</p>
        </header>
        <WorkstreamNavigation current={workstream} />
        <div className="baja-workstream-content">
          {isCnc ? <CncUprightContent /> : isWelded ? <WeldedUprightContent /> : <PortalUprightContent />}
        </div>
        <nav className="project-detail-nav" aria-label="Project navigation"><a className="text-link" href={sitePath('/projects/baja-upright')}>Back to Baja project hub <span aria-hidden="true">↗</span></a><a className="text-link" href={sitePath('/projects')}>All projects <span aria-hidden="true">↗</span></a></nav>
      </main>
    </PageLayout>
  )
}

export default BajaWorkstreamPage
