import { useState } from 'react'
import useReveal from './useReveal'

const reasons = [
  {id:'control',number:'01',title:'Feasibility first.',copy:'KEL undertakes feasibility studies and engineering evaluation for rooftop and ground-mounted solar systems.',note:'ASSESSMENT / DESIGN',image:'/media/kel-engineering-plans.webp',imageDescription:'Engineering planning photograph in the KEL company profile'},
  {id:'value',number:'02',title:'From plans to power.',copy:'The company profile documents supply, installation, testing and commissioning of the Munshiganj 25 kWp and Feni 5 kWp on-grid rooftop systems.',note:'SUPPLY / COMMISSIONING',image:'/media/kel-munshiganj-rooftop.webp',imageDescription:'25 kWp Munshiganj rooftop system photograph'},
  {id:'environment',number:'03',title:'Local engineering.',copy:'A multidisciplinary team and a four-decade record in Bangladesh inform design, management and construction supervision.',note:'POWER / BANGLADESH',image:'/media/kel-feni-school.webp',imageDescription:'Fulgazi school site in Feni, with a documented 5 kWp system'},
]

export default function Benefits() {
  const ref = useReveal()
  const [active, setActive] = useState('control')
  const selected = reasons.find((item) => item.id === active) ?? reasons[0]

  return (
    <section id="benefits" className="benefits-section benefits-section--cinematic" aria-labelledby="benefits-heading" ref={ref}>
      <div className="section-overline section-overline--benefits" data-reveal>
        <span className="index-mark"><span className="index-mark__cross">+</span> KEL / ENGINEERING CAPABILITIES</span>
        <span className="overline-right">06 / BEYOND THE PANELS</span>
      </div>

      <div className="benefits-intro benefits-intro--cinematic" data-reveal>
        <h2 id="benefits-heading">Experience<br /><em>in action.</em></h2>
        <p>KEL's documented capabilities cover feasibility, detailed design, supply, installation and commissioning.</p>
      </div>

      <div className="benefits-showcase">
        <figure className="benefits-showcase__scene" data-reveal aria-label={`Solar perspective: ${selected.title}`}>
          <div className="benefits-showcase__photos">
            {reasons.map((item) => (
              <img key={item.id} src={item.image} alt="" loading="lazy" decoding="async"
                className={`benefits-showcase__photo ${active === item.id ? 'benefits-showcase__photo--active' : ''}`}
                aria-hidden="true" width="1120" height="980" />
            ))}
          </div>
          <div className="benefits-showcase__glass" aria-hidden="true" />
          <span className="benefits-showcase__topline" aria-hidden="true">KNASH ENGINEERS LIMITED / SOLAR PERSPECTIVES</span>
          <div className="benefits-showcase__foot">
            <span>LIGHT, PUT TO WORK.</span>
            <span className="benefits-showcase__counter">{selected.number} <span>/</span> 03</span>
          </div>
          <figcaption className="visually-hidden" aria-live="polite" aria-atomic="true">
            {selected.imageDescription}. Source: official KEL company profile.
          </figcaption>
        </figure>

        <div className="benefits-showcase__stories" data-reveal aria-label="Explore solar benefits">
          <div className="benefits-showcase__instruction"><span>THREE AREAS OF EXPERIENCE</span><span>SELECT TO EXPLORE ↗</span></div>
          {reasons.map((item) => (
            <button type="button" key={item.id}
              className={`benefits-story ${active === item.id ? 'benefits-story--active' : ''}`}
              aria-pressed={active === item.id}
              onClick={() => setActive(item.id)}
            >
              <span className="benefits-story__number">/{item.number}</span>
              <span className="benefits-story__content">
                <span className="benefits-story__title">{item.title}</span>
                <span className="benefits-story__description">{item.copy}</span>
                <span className="benefits-story__tag">{item.note}</span>
              </span>
              <span className="benefits-story__arrow" aria-hidden="true">↗</span>
              <span className="benefits-story__progress" aria-hidden="true" />
            </button>
          ))}
          <p className="benefits-showcase__disclaimer">System performance depends on site conditions and engineering design. Images were provided in the KEL company profile.</p>
        </div>
      </div>

      <div className="benefits-endnote benefits-endnote--cinematic" data-reveal>
        <span>DESIGNED FOR THE LONG VIEW.</span>
        <span className="benefits-endnote-rule" aria-hidden="true" />
        <a href="#process">SEE HOW WE WORK <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  )
}
