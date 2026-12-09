import { useState } from 'react'
import useReveal from './useReveal'
import { portfolio } from '../data/companyContent'

const filters = ['All projects', 'Installed solar', 'Feasibility study', 'Power sector']

export default function CompanyRecord() {
  const ref = useReveal()
  const [filter, setFilter] = useState(filters[0])
  const visible = filter === filters[0] ? portfolio : portfolio.filter(item => item.type === filter)
  return (
    <section id="experience" className="content-section company-portfolio" ref={ref} aria-labelledby="experience-heading">
      <header className="content-heading" data-reveal>
        <h2 id="experience-heading">Project portfolio</h2>
        <p>Solar installations, feasibility studies and power-sector engineering assignments across Bangladesh.</p>
      </header>
      <div className="portfolio-filters" role="group" aria-label="Filter projects" data-reveal>
        {filters.map(item => <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
      </div>
      <div className="portfolio-list" aria-live="polite">
        {visible.map(item => <details key={item.id} className="portfolio-item">
          <summary><div className="portfolio-summary-title"><strong>{item.name}</strong><span>{item.location}</span></div><span className="portfolio-capacity">{item.capacity}</span><span className="portfolio-type">{item.type}</span><span className="portfolio-expand" aria-hidden="true">+</span></summary>
          <div className="portfolio-details">
            {item.photo && <img src={item.photo} alt="" loading="lazy" decoding="async" />}
            <div><dl>{item.client && <div><dt>Client</dt><dd>{item.client}</dd></div>}{item.dates && <div><dt>Duration</dt><dd>{item.dates}</dd></div>}<div><dt>{item.type === 'Feasibility study' || item.id === 'cpa' ? 'Proposed capacity' : 'Capacity'}</dt><dd>{item.capacity}</dd></div></dl><h4>KEL’s role</h4><p>{item.scope}</p></div>
          </div>
        </details>)}
      </div>
    </section>
  )
}
