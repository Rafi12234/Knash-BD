import useReveal from './useReveal'
import { purpose, team, companyAsset } from '../data/companyContent'

export default function CompanyDetails() {
  const ref = useReveal()
  return (
    <section className="company-details content-section" id="company" ref={ref} aria-labelledby="company-heading">
      <header className="content-heading" data-reveal>
        <h2 id="company-heading">Our company</h2>
        <p>Private Limited Company · Registration No. C-10563 · Serving Bangladesh since 1983.</p>
      </header>
      <div className="company-purpose">
        {purpose.map((item, index) => <article key={item.title} data-reveal style={{ '--stagger': index * 85 + 'ms' }}><h3>{item.title}</h3><p>{item.text}</p></article>)}
      </div>
      <div className="company-leadership">
        <h3 className="content-subheading" data-reveal>Leadership</h3>
        <p className="content-lead" data-reveal>Our leadership is supported by a multidisciplinary team of engineers, technical professionals, planners and specialists, and an active panel of associate consultants.</p>
        <div className="leadership-grid">
          {team.map((person, index) => {
            const photo = companyAsset(person.photo)
            return <article className="leader-card" key={person.name} data-reveal style={{ '--stagger': index * 95 + 'ms' }}>
              {photo && <img src={photo} alt="" width="218" height="283" loading="lazy" decoding="async" />}
              <div><h4>{person.name}</h4><p className="leader-role">{person.role}</p><p>{person.bio}</p></div>
            </article>
          })}
        </div>
      </div>
      <div className="company-credentials" data-reveal>
        <h3>Credentials</h3>
        <dl><div><dt>Firm</dt><dd>Knash Engineers Ltd. (KEL)</dd></div><div><dt>Registration</dt><dd>C-10563</dd></div><div><dt>SREDA stakeholder ID</dt><dd>StID#666</dd></div><div><dt>Service coverage</dt><dd>Bangladesh</dd></div></dl>
      </div>
    </section>
  )
}
