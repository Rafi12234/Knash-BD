import { useRef, useState } from 'react'
import useReveal from './useReveal'

// Completed rooftop systems and feasibility assignments from KEL's company profile.
const studies = [
  {number:'01',short:'Munshiganj',tab:'25 kWp',category:'25 kWp / DOCUMENTED INSTALLATION',headline:'Rooftop solar in service.',description:'On-grid Munshiganj rooftop system: feasibility, drawings and design, cost estimate, supply, installation, testing and commissioning.',image:'/media/kel-munshiganj-array.webp',alt:'Munshiganj rooftop system photograph',scope:'Completed installation'},
  {number:'02',short:'Feni school',tab:'5 kWp',category:'5 kWp / DOCUMENTED INSTALLATION',headline:'Solar at a school.',description:'Fulgazi Government Pilot High School: on-grid rooftop feasibility, design, supply, installation, testing and commissioning.',image:'/media/kel-feni-school.webp',alt:'Fulgazi school rooftop system photograph',scope:'Completed installation'},
  {number:'03',short:'BMA study',tab:'BMA',category:'5,000 kWp / FEASIBILITY STUDY',headline:'Designing for scale.',description:'Bangladesh Military Academy: rooftop solar feasibility study only. The capacity is not claimed as installed.',image:'/media/kel-engineering-plans.webp',alt:'Engineering planning photograph, not the BMA site',scope:'Feasibility study'},
  {number:'04',short:'Ground study',tab:'Land',category:'10 MWp + 2 MWp / FEASIBILITY STUDIES',headline:'Assessing land-based solar.',description:'Munshiganj: studies for 10 MWp and 2 MWp ground-mounted plants. No completed installation is claimed.',image:'/media/kel-engineering-plans.webp',alt:'Engineering photo; not a ground-mount project site',scope:'Feasibility studies'},
]

export default function Projects() {
  const sectionRef = useReveal()
  const buttonsRef = useRef([])
  const [active, setActive] = useState(0)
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
        <span className="overline-right">08 / SOLAR ASSIGNMENTS</span>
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
