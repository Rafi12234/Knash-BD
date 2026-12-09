import useReveal from './useReveal'
import { serviceAreas } from '../data/companyContent'

export default function Services() {
  const ref = useReveal()
  return <section className="content-section engineering-services" id="services" ref={ref} aria-labelledby="services-heading">
    <header className="content-heading" data-reveal><h2 id="services-heading">Engineering services</h2><p>Integrated consultancy, EPC, import and supply across power, infrastructure and renewable energy.</p></header>
    <div className="engineering-grid">
      {serviceAreas.map((service, index) => <article className="engineering-card" key={service.title} data-reveal style={{ '--stagger': index * 85 + 'ms' }}>
        <h3>{service.title}</h3><ul>{service.items.map(item => <li key={item}>{item}</li>)}</ul>
      </article>)}
    </div>
  </section>
}
