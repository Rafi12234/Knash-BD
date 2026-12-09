import useReveal from './useReveal'

import { reasons } from '../data/companyContent'

export default function Benefits() {
  const sectionRef = useReveal()
  return (
    <section className="why-solar" id="benefits" ref={sectionRef} aria-labelledby="why-solar-heading">

      <div className="why-solar__intro" data-reveal>
        <h2 id="why-solar-heading">Why choose <em>KEL?</em></h2>
        <p>Decades of engineering expertise, integrated services and a commitment to responsible project delivery.</p>
      </div>

      <figure className="why-solar__visual" data-reveal>
        <img
          src="/media/solar-benefit-environment.webp"
          alt=""
          width="1920"
          height="1080"
          loading="lazy"
          decoding="async"
        />
        <span className="why-solar__visual-shade" aria-hidden="true" />
      </figure>

      <div className="why-solar__reasons" role="list" aria-label="Reasons to choose KEL">
        {reasons.map(reason => (
          <article className="why-solar__reason" role="listitem" key={reason.title} data-reveal>
            <h3>{reason.title}</h3>
            <p>{reason.detail}</p>
          </article>
        ))}
      </div>

    </section>
  )
}
