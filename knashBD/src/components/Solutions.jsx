import { useState } from 'react'
import useReveal from './useReveal'

// Selected documented solar work; feasibility capacities are not built capacity.
const applications = [
  {id:'residential',index:'01',title:'Rooftop solar',subtitle:'25 kWp · Munshiganj',details:'On-grid rooftop project covering feasibility, drawings, design, cost estimation, supply, installation, testing and commissioning.',caption:'DOCUMENTED INSTALLATION / MUNSHIGANJ',image:'/media/kel-munshiganj-array.webp',imageAlt:'25 kWp Munshiganj rooftop photovoltaic modules from KEL company profile'},
  {id:'commercial',index:'02',title:'Institutional',subtitle:'5,000 kWp · BMA study',details:'Rooftop solar feasibility study for Bangladesh Military Academy. The quoted capacity is for the study, not an installed system.',caption:'FEASIBILITY STUDY / BANGLADESH MILITARY ACADEMY',image:'/media/kel-engineering-plans.webp',imageAlt:'Company engineering photograph; not a BMA installation photo'},
  {id:'ground',index:'03',title:'Ground-mount',subtitle:'10 MWp & 2 MWp · Studies',details:'Feasibility studies for two land-based solar plants in Munshiganj. KEL does not present these studies as commissioned plants.',caption:'FEASIBILITY STUDIES / MUNSHIGANJ',image:'/media/kel-engineering-plans.webp',imageAlt:'Company engineering photograph; not a ground-mount plant photo'},
]

export default function Solutions() {
  const sectionRef = useReveal()
  const [active, setActive] = useState('residential')
  const selected = applications.find((item) => item.id === active) ?? applications[0]

  return (
    <section className="solutions-section" id="solutions" aria-labelledby="solutions-heading" ref={sectionRef}>
      <div className="section-overline" data-reveal>
        <span className="index-mark"><span className="index-mark__cross">+</span> SOLAR PROJECT EXPERIENCE</span>
        <span className="overline-right">05 / FORM MEETS FUNCTION</span>
      </div>

      <div className="solutions-intro" data-reveal>
        <h2 id="solutions-heading">Engineering<br /><em>solar futures.</em></h2>
        <p>From rooftop installations to institutional and ground-mounted feasibility studies, KEL's work spans project planning and execution.</p>
      </div>

      <div className="solutions-workspace">
        <div className="solutions-selector" data-reveal aria-label="Solar applications">
          <p className="solutions-selector-label">CHOOSE AN APPLICATION <span aria-hidden="true">↘</span></p>
          {applications.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`solution-option ${active === item.id ? 'solution-option--active' : ''}`}
              onClick={() => setActive(item.id)}
              aria-pressed={active === item.id}
              aria-controls="solution-description"
            >
              <span className="solution-option-number">/{item.index}</span>
              <span className="solution-option-title">{item.title}</span>
              <span className="solution-option-arrow" aria-hidden="true">↗</span>
            </button>
          ))}
          <div className="solutions-selector-foot">SELECTION / {selected.index} OF 03</div>
        </div>

        <figure className="solutions-figure solutions-figure--photographic" data-reveal>
          <div className="solutions-image-frame solutions-photo-stage">
            {applications.map((item) => (
              <img
                key={item.id}
                className={`solutions-photograph ${active === item.id ? 'solutions-photograph--active' : ''}`}
                src={item.image}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                width="1254"
                height="1254"
              />
            ))}
            <span className="solutions-photo-shade" aria-hidden="true" />
            <span className="solutions-photo-topline" aria-hidden="true">KN / {selected.index} — SOLAR APPLICATIONS</span>
            <span className="solutions-photo-index" aria-hidden="true">{selected.index} / 03</span>
          </div>
          <figcaption className="solutions-caption solutions-caption--immersive" id="solution-description">
            {applications.map((item) => {
              const isActive = active === item.id
              return (
                <div
                  key={item.id}
                  className={`solutions-overlay-panel ${isActive ? 'solutions-overlay-panel--active' : ''}`}
                  aria-hidden={!isActive}
                >
                  <div className="solutions-overlay-meta">
                    <span>{item.caption}</span>
                    <span>FIG. {item.index} / 03</span>
                  </div>
                  <h3>{item.subtitle}</h3>
                  <p>{item.details}</p>
                  <span className="solutions-overlay-accent" aria-hidden="true" />
                </div>
              )
            })}
          </figcaption>
          <span className="visually-hidden" aria-live="polite" aria-atomic="true">
            {selected.title} solar: {selected.subtitle} {selected.details}
            Source images are from the KEL company profile; study-only images are not site photographs.
          </span>
        </figure>
      </div>
      <div className="solutions-endnote" data-reveal>
        <span>PROJECT SOURCES / KEL COMPANY PROFILE · STUDY AND INSTALLATION SCOPES IDENTIFIED</span>
        <a href="#benefits">WHY CONSIDER SOLAR? <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  )
}
