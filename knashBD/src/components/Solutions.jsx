import { useState } from 'react'
import useReveal from './useReveal'
import { rooftopServices, groundServices } from '../data/companyContent'

// Selected documented solar work; feasibility capacities are not built capacity.
const applications = [
  {id:'residential',title:'Residential',subtitle:'Residential rooftop solar',details:'For homeowners, residential complexes and private housing. System design matched to the building, energy needs and site conditions.',image:'/media/solar-residential.webp',services:rooftopServices},
  {id:'commercial',title:'Commercial & institutional',subtitle:'Commercial and institutional rooftop solar',details:'For offices, educational institutions, hotels, shopping centers and corporate facilities.',image:'/media/solar-commercial.webp',services:rooftopServices},
  {id:'industrial',title:'Industrial',subtitle:'Industrial rooftop solar',details:'For factories, manufacturing industries and warehouses, with engineering suited to site and consumption requirements.',image:'/media/portfolio-commercial.webp',services:rooftopServices},
  {id:'ground',title:'Ground-mounted',subtitle:'Ground-mounted solar',details:'For developers, government agencies, industrial organizations, landowners, utilities and institutional clients.',image:'/media/solar-ground-mount.webp',services:groundServices},
]

export default function Solutions() {
  const sectionRef = useReveal()
  const [active, setActive] = useState('residential')
  const selected = applications.find((item) => item.id === active) ?? applications[0]

  return (
    <section className="solutions-section" id="solutions" aria-labelledby="solutions-heading" ref={sectionRef}>

      <div className="solutions-intro" data-reveal>
        <h2 id="solutions-heading">Solar<br /><em>solutions.</em></h2>
        <p>Engineering, equipment supply, installation and long-term support for rooftop and ground-mounted solar PV systems.</p>
      </div>

      <div className="solutions-workspace">
        <div className="solutions-selector" data-reveal aria-label="Solar applications">
          {applications.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`solution-option ${active === item.id ? 'solution-option--active' : ''}`}
              onClick={() => setActive(item.id)}
              aria-pressed={active === item.id}
              aria-controls="solution-description"
            >
              <span className="solution-option-title">{item.title}</span>
              <span className="solution-option-arrow" aria-hidden="true">↗</span>
            </button>
          ))}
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
                  <h3>{item.subtitle}</h3>
                  <p>{item.details}</p>
                  <span className="solutions-overlay-accent" aria-hidden="true" />
                </div>
              )
            })}
          </figcaption>
          <span className="visually-hidden" aria-live="polite" aria-atomic="true">
            {selected.subtitle}: {selected.details}
            Images are conceptual illustrations, not photographs of KEL project sites.
          </span>
        </figure>
      </div>
      <div className="solar-inclusions" key={selected.id} aria-live="polite">
        <h3>Services included</h3><ul>{selected.services.map(service => <li key={service}>{service}</li>)}</ul>
      </div>
    </section>
  )
}
