import { useRef, useState } from 'react'
import useReveal from './useReveal'

// Completed rooftop systems and feasibility assignments from KEL's company profile.
const studies = [
  {number:'01',short:'Munshiganj',tab:'25 kWp',category:'25 kWp / ON-GRID ROOFTOP / COMPLETED',headline:'25 kWp. Solar in service.',description:'Munshiganj rooftop project: feasibility study, engineering drawings and design, cost estimation, supply, installation, testing and commissioning.',image:'/media/kel-munshiganj-25kwp-01.jpg',alt:'Original photograph of the completed 25 kWp Munshiganj rooftop solar array',scope:'Completed installation'},
  {number:'02',short:'Feni school',tab:'5 kWp',category:'5 kWp / DOCUMENTED INSTALLATION',headline:'Solar at a school.',description:'Fulgazi Government Pilot High School: on-grid rooftop feasibility, design, supply, installation, testing and commissioning.',image:'/media/kel-feni-school.webp',alt:'Fulgazi school rooftop system photograph',scope:'Completed installation'},
  {number:'03',short:'BMA study',tab:'BMA',category:'5,000 kWp / FEASIBILITY STUDY',headline:'Designing for scale.',description:'Bangladesh Military Academy: rooftop solar feasibility study only. The capacity is not claimed as installed.',image:'/media/kel-engineering-plans.webp',alt:'Engineering planning photograph, not the BMA site',scope:'Feasibility study'},
  {number:'04',short:'Ground study',tab:'Land',category:'10 MWp + 2 MWp / FEASIBILITY STUDIES',headline:'Assessing land-based solar.',description:'Munshiganj: studies for 10 MWp and 2 MWp ground-mounted plants. No completed installation is claimed.',image:'/media/kel-engineering-plans.webp',alt:'Engineering photo; not a ground-mount project site',scope:'Feasibility studies'},
]

// Original site photographs supplied for the documented 25 kWp Munshiganj installation.
// The fifth uploaded image duplicated the first photograph, so it is intentionally omitted.
const munshiganjPhotos = [
  {
    image: '/media/kel-munshiganj-25kwp-01.jpg',
    title: 'Rooftop photovoltaic array',
    description: 'A close, wide view across the installed solar modules and mounting structure.',
    alt: 'Wide view across dark rooftop solar modules, with neighboring roofs and trees behind them.',
  },
  {
    image: '/media/kel-munshiganj-25kwp-02.jpg',
    title: 'Solar array at sunset',
    description: 'A second perspective showing the installed panels reflecting the late-day light.',
    alt: 'Rooftop solar array photographed at sunset, reflecting orange light with trees and buildings behind it.',
  },
  {
    image: '/media/kel-munshiganj-25kwp-03.jpg',
    title: 'Installation from above',
    description: 'The panel configuration viewed from an elevated position at the project site.',
    alt: 'Photograph of an array of rooftop solar panels on a blue metal roof, framed by nearby branches.',
  },
  {
    image: '/media/kel-munshiganj-25kwp-04.jpg',
    title: 'Full rooftop context',
    description: 'A wider view documenting how the rooftop solar installation sits on the building.',
    alt: 'Wider photograph of the solar-panel array mounted above a blue metal roof at the Munshiganj site.',
  },
]

export default function Projects() {
  const sectionRef = useReveal()
  const buttonsRef = useRef([])
  const [active, setActive] = useState(0)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const nextIndex = (active + 1) % studies.length
  const next = studies[nextIndex]

  const handleKeys = (event, index) => {
    let target
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') target = (index + 1) % studies.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') target = (index - 1 + studies.length) % studies.length
    else if (event.key === 'Home') target = 0
    else if (event.key === 'End') target = studies.length - 1
    else return
    event.preventDefault()
    setActive(target)
    buttonsRef.current[target]?.focus()
  }

  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-heading" ref={sectionRef}>
      <div className="section-overline projects-overline" data-reveal>
        <span className="index-mark"><span className="index-mark__cross">+</span> SELECTED EXPERIENCE / OFFICIAL COMPANY PROFILE</span>
        <span className="overline-right">08 / SELECTED SOLAR WORK</span>
      </div>
      <div className="projects-intro" data-reveal>
        <h2 id="projects-heading">Engineering<br /><em>in practice.</em></h2>
        <div className="projects-intro-aside">
          <span className="projects-intro-line" aria-hidden="true" />
          <p>Explore documented rooftop installations and feasibility assignments. Study capacities are clearly distinguished from commissioned work.</p>
          <span className="projects-select-label">SELECT AN ASSIGNMENT <span aria-hidden="true">↘</span></span>
        </div>
      </div>
      <div className="projects-accordion" data-reveal aria-label="Explore documented KEL assignments">
        {studies.map((study, index) => {
          const selected = index === active
          return (
            <article key={study.number} className={selected ? 'projects-pane projects-pane--active' : 'projects-pane'}
              onMouseEnter={() => {
                if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setActive(index)
              }}>
              <button type="button" className="projects-pane-surface"
                ref={(element) => { buttonsRef.current[index] = element }}
                aria-pressed={selected}
                aria-label={study.number + ' ' + study.short + '. ' + study.headline + ' ' + study.description + ' Scope: ' + study.scope + '.'}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                onKeyDown={(event) => handleKeys(event, index)}>
                <img className="projects-pane-image" src={study.image} alt="" width="1600" height="1066"
                  loading="lazy" decoding="async" />
                <span className="projects-pane-shade" aria-hidden="true" />
                <span className="projects-pane-top" aria-hidden="true">
                  <span>KEL / PROJECT {study.number}</span><span>+</span>
                </span>
                <span className="projects-pane-headline" aria-hidden="true">{study.headline}</span>
                <span className="projects-pane-bottom" aria-hidden="true">
                  <span className="projects-pane-name">{selected ? study.short : study.tab}<span>↗</span></span>
                  <span className="projects-pane-description">{study.description}</span>
                  <span className="projects-pane-category">{study.category}</span>
                </span>
              </button>
              {selected && (
                <button type="button" className="projects-next" onClick={() => setActive(nextIndex)}
                  aria-label={'Next assignment: ' + next.short}>
                  <img src={next.image} alt="" aria-hidden="true" loading="lazy" />
                  <span aria-hidden="true">↗</span>
                </button>
              )}
            </article>
          )
        })}
      </div>
      <div className="kel-project-archive" data-reveal aria-label="Photographic record of the 25 kWp Munshiganj rooftop solar project">
        <div className="kel-project-archive__intro">
          <span className="kel-project-archive__eyebrow"><span aria-hidden="true">✳</span> PROJECT 01 / ORIGINAL SITE PHOTOGRAPHS</span>
          <h3><span>25 kWp Rooftop Solar System</span><em>Munshiganj, Bangladesh.</em></h3>
          <p>Documented on-grid installation. KEL's scope includes feasibility, drawings and design, cost estimation, supply, installation, testing and commissioning.</p>
          <dl className="kel-project-archive__facts">
            <div><dt>Installed capacity</dt><dd>25 kWp</dd></div>
            <div><dt>System type</dt><dd>On-grid rooftop solar</dd></div>
            <div><dt>Location</dt><dd>Munshiganj, Bangladesh</dd></div>
            <div><dt>Project status</dt><dd>Installed &amp; commissioned</dd></div>
          </dl>
        </div>

        <div className="kel-project-archive__gallery" role="group" aria-label="Four original Munshiganj project photographs">
          <figure className="kel-project-archive__figure">
            <div className="kel-project-archive__stage">
              {munshiganjPhotos.map((photo, index) => (
                <img
                  key={photo.image}
                  className={`kel-project-archive__photo ${index === galleryIndex ? 'kel-project-archive__photo--active' : ''}`}
                  src={photo.image}
                  alt={index === galleryIndex ? photo.alt : ''}
                  aria-hidden={index !== galleryIndex}
                  loading="lazy"
                  decoding="async"
                  width="1280"
                  height={index < 2 ? '720' : '960'}
                />
              ))}
              <div className="kel-project-archive__photo-label" aria-hidden="true">
                <span>KEL / MUNSHIGANJ / 25 kWp</span>
                <span>{String(galleryIndex + 1).padStart(2, '0')} — 04</span>
              </div>
            </div>
            <figcaption className="kel-project-archive__caption" aria-live="polite" aria-atomic="true">
              <div key={galleryIndex}>
                <span>ORIGINAL PROJECT PHOTOGRAPH / {String(galleryIndex + 1).padStart(2, '0')}</span>
                <strong>{munshiganjPhotos[galleryIndex].title}</strong>
                <p>{munshiganjPhotos[galleryIndex].description}</p>
              </div>
              <div className="kel-project-archive__arrows">
                <button type="button" onClick={() => setGalleryIndex(value => (value + munshiganjPhotos.length - 1) % munshiganjPhotos.length)} aria-label="Previous project photograph">←</button>
                <button type="button" onClick={() => setGalleryIndex(value => (value + 1) % munshiganjPhotos.length)} aria-label="Next project photograph">→</button>
              </div>
            </figcaption>
          </figure>
          <div className="kel-project-archive__thumbs" aria-label="Select project photograph">
            {munshiganjPhotos.map((photo, index) => (
              <button
                key={photo.image}
                type="button"
                onClick={() => setGalleryIndex(index)}
                className={`kel-project-archive__thumb ${galleryIndex === index ? 'kel-project-archive__thumb--active' : ''}`}
                aria-label={`Show photo ${index + 1}: ${photo.title}`}
                aria-pressed={galleryIndex === index}
              >
                <img src={photo.image} alt="" loading="lazy" decoding="async" width="1280" height={index < 2 ? '720' : '960'}/>
                <span>{String(index + 1).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
          <p className="kel-project-archive__credit">Photographs supplied for the Munshiganj project. Original 1280 px images; no artificial upscaling.</p>
        </div>
      </div>
      <div className="projects-endnote" data-reveal>
        <span>PROJECT PHOTOS FROM COMPANY PROFILE / STUDIES ARE NOT COMPLETED INSTALLATIONS</span>
        <span className="projects-endnote-line" aria-hidden="true" />
        <a href="#experience">FULL EXPERIENCE REGISTER <span aria-hidden="true">↗</span></a>
      </div>
      <p className="visually-hidden" aria-live="polite" aria-atomic="true">
        Showing {studies[active].short}: {studies[active].alt}. {studies[active].description}
      </p>
    </section>
  )
}
