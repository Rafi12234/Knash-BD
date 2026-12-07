import useReveal from './useReveal'

const reasons = [
  {
    index: '01',
    title: 'Generation where you need it.',
    detail: 'Solar produces electricity at the point of use. The benefits depend on available sunlight, system design and how the site consumes energy.',
  },
  {
    index: '02',
    title: 'A longer view.',
    detail: 'A carefully planned system may offset purchased electricity over time. Performance and financial outcomes depend on the site and equipment.',
  },
  {
    index: '03',
    title: 'A lower-carbon source.',
    detail: 'Solar can help reduce reliance on fossil-fuel-generated electricity. Actual environmental impact varies with the system and electricity mix.',
  },
]

export default function Benefits() {
  const sectionRef = useReveal()
  return (
    <section className="why-solar" id="benefits" ref={sectionRef} aria-labelledby="why-solar-heading">

      <div className="why-solar__intro" data-reveal>
        <h2 id="why-solar-heading">The case for <em>solar.</em></h2>
        <p>More than a change in technology, solar is a decision about where energy comes from — and how a building can use it over time.</p>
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
        <figcaption className="why-solar__visual-note">
          <span>Illustrative image</span>
        </figcaption>
      </figure>

      <div className="why-solar__reasons" role="list" aria-label="Reasons to consider solar">
        {reasons.map(reason => (
          <article className="why-solar__reason" role="listitem" key={reason.index} data-reveal>
            <h3>{reason.title}</h3>
            <p>{reason.detail}</p>
          </article>
        ))}
      </div>

      <div className="why-solar__endnote" data-reveal>
        <a href="#process">HOW KEL WORKS <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  )
}
