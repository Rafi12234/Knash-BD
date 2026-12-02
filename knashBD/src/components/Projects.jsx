import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import useReveal from './useReveal'

// Only commissioned rooftop installations appear in this featured-project accordion.
// Other KEL feasibility studies remain documented in the separate experience register.
const projects = [
  {
    number: '01',
    short: 'Munshiganj',
    tab: '25 kWp',
    category: '25 kWp / ON-GRID ROOFTOP / COMPLETED',
    headline: '25 kWp. Solar in service.',
    description: 'Feasibility study, engineering drawings and design, cost estimation, supply, installation, testing and commissioning of a 25 kWp on-grid rooftop solar system in Munshiganj.',
    scope: 'Installed and commissioned rooftop system',
    image: '/media/kel-munshiganj-25kwp-01.jpg',
    imagePosition: 'center center',
    photos: [
      { src: '/media/kel-munshiganj-25kwp-01.jpg', title: 'Rooftop solar array', alt: 'Installed panels stretching across a rooftop with trees and nearby tiled roofs behind them.' },
      { src: '/media/kel-munshiganj-25kwp-02.jpg', title: 'Panels in evening light', alt: 'Solar panels reflecting warm sunset light at the rooftop site.' },
      { src: '/media/kel-munshiganj-25kwp-03.jpg', title: 'Array and mounting structure', alt: 'Photovoltaic modules mounted above a blue metal roof, seen through tree branches.' },
      { src: '/media/kel-munshiganj-25kwp-04.jpg', title: 'Wider rooftop view', alt: 'Wider view of the solar array and its position above the building roof.' },
    ],
  },
  {
    number: '02',
    short: 'Feni school',
    tab: '5 kWp',
    category: '5 kWp / ON-GRID ROOFTOP / COMPLETED',
    headline: 'Solar for a school.',
    description: '5 kWp on-grid rooftop solar system at Fulgazi Government Pilot High School, Feni. KEL’s documented scope covers feasibility, drawings and design, cost estimation, supply, installation, testing and commissioning.',
    scope: 'Installed and commissioned school rooftop system',
    image: '/media/kel-feni-5kwp-01.webp',
    imagePosition: 'center 35%',
    photos: [
      { src: '/media/kel-feni-5kwp-01.webp', title: 'School rooftop installation', alt: 'School building in Feni with a small solar array mounted on its rooftop under a blue sky.' },
      { src: '/media/kel-feni-5kwp-02.webp', title: 'Inverter and electrical controls', alt: 'Solar inverter, electrical distribution equipment and operating instructions installed indoors at the Feni project.' },
    ],
  },
]

const formatIndex = (index) => String(index + 1).padStart(2, '0')

function GalleryModal({ viewer, onClose, onMove, onSelect, dialogRef, closeRef }) {
  const project = projects[viewer.projectIndex]
  const photo = project.photos[viewer.photoIndex]

  return createPortal(
    <div
      className="project-lightbox"
      role="presentation"
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}
    >
      <section
        className="project-lightbox__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-lightbox-heading"
        aria-describedby="project-lightbox-description"
        ref={dialogRef}
      >
        <div className="project-lightbox__topbar">
          <div className="project-lightbox__identity">
            <span className="project-lightbox__eyebrow">KEL / DOCUMENTED INSTALLATION / {project.number}</span>
            <h3 id="project-lightbox-heading">{project.short} <span>/ {project.tab}</span></h3>
          </div>
          <button type="button" className="project-lightbox__close" ref={closeRef} onClick={onClose} aria-label="Close project photo viewer">
            <span aria-hidden="true">×</span> CLOSE
          </button>
        </div>
        <div className="project-lightbox__main">
          <button type="button" className="project-lightbox__arrow project-lightbox__arrow--previous" onClick={() => onMove(-1)} aria-label="Previous photograph"><span aria-hidden="true">←</span></button>
          <figure className="project-lightbox__figure" key={photo.src}>
            <img src={photo.src} alt={photo.alt} className="project-lightbox__image" />
            <figcaption id="project-lightbox-description">
              <strong>{photo.title}</strong>
              <span>{formatIndex(viewer.photoIndex)} / {String(project.photos.length).padStart(2, '0')}</span>
            </figcaption>
          </figure>
          <button type="button" className="project-lightbox__arrow project-lightbox__arrow--next" onClick={() => onMove(1)} aria-label="Next photograph"><span aria-hidden="true">→</span></button>
        </div>
        <div className="project-lightbox__thumbnails" aria-label="Select a project photograph">
          {project.photos.map((item, index) => (
            <button
              type="button"
              key={item.src}
              className={`project-lightbox__thumbnail ${viewer.photoIndex === index ? 'project-lightbox__thumbnail--active' : ''}`}
              onClick={() => onSelect(index)}
              aria-label={`Show photo ${index + 1}: ${item.title}`}
              aria-pressed={viewer.photoIndex === index}
            >
              <img src={item.src} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
        <p className="project-lightbox__note">Original site photographs supplied for this project. Press Esc to close; use ← and → to navigate.</p>
      </section>
    </div>,
    document.body
  )
}

export default function Projects() {
  const sectionRef = useReveal()
  const buttonsRef = useRef([])
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const returnFocusRef = useRef(null)
  const [active, setActive] = useState(0)
  const [viewer, setViewer] = useState(null)
  const viewerOpen = viewer !== null

  const openGallery = (projectIndex, photoIndex, event) => {
    returnFocusRef.current = event.currentTarget
    setViewer({ projectIndex, photoIndex })
  }
  const closeGallery = () => setViewer(null)
  const moveGallery = (direction) => setViewer(current => current ? {
    ...current,
    photoIndex: (current.photoIndex + direction + projects[current.projectIndex].photos.length) % projects[current.projectIndex].photos.length,
  } : null)
  const selectGallery = (photoIndex) => setViewer(current => current ? { ...current, photoIndex } : null)

  // Modal focus, scroll locking and keyboard operation are independent of changing photos.
  useEffect(() => {
    if (!viewerOpen) return undefined
    const lastOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setViewer(null)
      } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault()
        const direction = event.key === 'ArrowRight' ? 1 : -1
        setViewer(current => current ? {
          ...current,
          photoIndex: (current.photoIndex + direction + projects[current.projectIndex].photos.length) % projects[current.projectIndex].photos.length,
        } : null)
      } else if (event.key === 'Tab') {
        const focusables = [...(dialogRef.current?.querySelectorAll('button:not([disabled])') ?? [])]
        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = lastOverflow
      returnFocusRef.current?.focus()
    }
  }, [viewerOpen])

  const handleProjectKeys = (event, index) => {
    let target
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') target = (index + 1) % projects.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') target = (index - 1 + projects.length) % projects.length
    else if (event.key === 'Home') target = 0
    else if (event.key === 'End') target = projects.length - 1
    else return
    event.preventDefault()
    setActive(target)
    buttonsRef.current[target]?.focus()
  }

  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-heading" ref={sectionRef}>
      <div className="section-overline projects-overline" data-reveal>
        <span className="index-mark"><span className="index-mark__cross">+</span> SELECTED EXPERIENCE / ORIGINAL SITE PHOTOGRAPHS</span>
        <span className="overline-right">08 / COMPLETED SOLAR INSTALLATIONS</span>
      </div>
      <div className="projects-intro" data-reveal>
        <h2 id="projects-heading">Engineering<br /><em>in practice.</em></h2>
        <div className="projects-intro-aside">
          <span className="projects-intro-line" aria-hidden="true" />
          <p>Two commissioned solar installations, documented through original site photographs. Choose a project to explore its details and open the full photo collection.</p>
          <span className="projects-select-label">EXPLORE A PROJECT <span aria-hidden="true">↘</span></span>
        </div>
      </div>
      <div className="projects-accordion" data-reveal aria-label="Choose between the Munshiganj and Feni completed installations">
        {projects.map((project, index) => {
          const selected = index === active
          return (
            <article
              key={project.number}
              className={`projects-pane ${selected ? 'projects-pane--active' : ''}`}
              onMouseEnter={() => {
                if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setActive(index)
              }}
            >
              <button
                type="button"
                className="projects-pane-surface"
                ref={(node) => { buttonsRef.current[index] = node }}
                aria-pressed={selected}
                aria-label={`${project.number}: ${project.short}. ${project.category}. ${project.description}`}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                onKeyDown={event => handleProjectKeys(event, index)}
              >
                <img className="projects-pane-image" style={{ objectPosition: project.imagePosition }} src={project.image} alt="" loading="lazy" decoding="async" />
                <span className="projects-pane-shade" aria-hidden="true" />
                <span className="projects-pane-top" aria-hidden="true"><span>KEL / PROJECT {project.number}</span><span>+</span></span>
                <span className="projects-pane-headline" aria-hidden="true">{project.headline}</span>
                <span className="projects-pane-bottom" aria-hidden="true">
                  <span className="projects-pane-name">{selected ? project.short : project.tab}<span>↗</span></span>
                  <span className="projects-pane-description">{project.description}</span>
                  <span className="projects-pane-category">{project.category}</span>
                </span>
              </button>
              {selected && (
                <div className="projects-photo-peek" role="group" aria-label={`${project.short} photo previews`}>
                  <span className="projects-photo-peek__label">ON SITE / PHOTO RECORD</span>
                  <div className="projects-photo-peek__row">
                    {project.photos.slice(0, 3).map((photo, photoIndex) => (
                      <button key={photo.src} type="button" className="projects-photo-peek__tile"
                        onClick={event => openGallery(index, photoIndex, event)} aria-label={`Open ${project.short} photo ${photoIndex + 1}: ${photo.title}`}>
                        <img src={photo.src} alt="" loading="lazy" decoding="async" />
                        <span>{formatIndex(photoIndex)}</span>
                      </button>
                    ))}
                    <button type="button" className="projects-photo-peek__all" onClick={event => openGallery(index, 0, event)}>
                      <span>VIEW ALL</span>
                      <strong>{String(project.photos.length).padStart(2, '0')} PHOTOS <span aria-hidden="true">↗</span></strong>
                    </button>
                  </div>
                </div>
              )}
            </article>
          )
        })}
      </div>
      <div className="projects-endnote" data-reveal>
        <span>ORIGINAL PHOTOGRAPHS / INSTALLED SYSTEMS / MUNSHIGANJ & FENI</span>
        <span className="projects-endnote-line" aria-hidden="true" />
        <a href="#experience">VIEW OTHER STUDIES & EXPERIENCE <span aria-hidden="true">↗</span></a>
      </div>
      <p className="visually-hidden" aria-live="polite" aria-atomic="true">Showing {projects[active].short}: {projects[active].description}</p>
      {viewer && (
        <GalleryModal viewer={viewer} onClose={closeGallery} onMove={moveGallery} onSelect={selectGallery} dialogRef={dialogRef} closeRef={closeRef} />
      )}
    </section>
  )
}