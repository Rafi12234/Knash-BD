import useReveal from './useReveal'
import { kel, solarExperience, powerExperience, leadership } from '../data/companyProfile'

const capabilities = [
  {name:'Substation & transmission EPC',details:'Design, drawings and construction as EPC contractor.'},
  {name:'Solar power',details:'Feasibility, design, drawings, supply, testing and commissioning for rooftop and ground-mounted projects.'},
  {name:'Architecture & buildings',details:'Office, residential, commercial, industrial, hospital and school projects.'},
  {name:'Roads, bridges & farms',details:'Planning, surveying and design of feeder roads, highways and bridges.'},
  {name:'Engineering studies',details:'Feasibility, environmental, socio-economic and geotechnical work.'},
  {name:'Project management & tendering',details:'Supervision, tender documents, BOQs and technical specifications.'},
]
export default function CompanyRecord() {
  const ref=useReveal()
  return (
    <section id="experience" className="kel-record" ref={ref} aria-labelledby="kel-record-heading">
      <div className="section-overline kel-record__overline" data-reveal>
        <span className="index-mark"><span className="index-mark__cross">+</span> KEL / OFFICIAL COMPANY PROFILE</span>
        <span className="overline-right">PROJECT RECORD / BANGLADESH</span>
      </div>
      <div className="kel-record__intro" data-reveal>
        <h2 id="kel-record-heading">Our work,<br/><em>in detail.</em></h2>
        <p>Selected assignments published by Knash Engineers Limited. We distinguish installed systems from feasibility-only work and identify the scope performed by KEL.</p>
      </div>

      <div className="kel-record__block">
        <div className="kel-record__block-heading" data-reveal><span>01 / SOLAR</span><h3>Solar experience</h3><span>{solarExperience.length} documented assignments</span></div>
        <div className="kel-record__table" role="list" aria-label="Documented solar assignments">
          {solarExperience.map((item,index)=>(
            <article className="kel-record__row" role="listitem" key={item.name} data-reveal style={{'--stagger':`${index*35}ms`}}>
              <span className="kel-record__index">{String(index+1).padStart(2,'0')}</span>
              <div className="kel-record__project"><h4>{item.name}</h4><p>{item.scope}</p></div>
              <strong className="kel-record__capacity">{item.capacity}</strong>
              <span className={item.status.toLowerCase().includes('feasibility stud')?'kel-record__status kel-record__status--study':'kel-record__status'}>{item.status}</span>
            </article>
          ))}
        </div>
        <p className="kel-record__note">Capacities for feasibility studies are proposal/study values. They are not counted as installed solar capacity.</p>
      </div>

      <div className="kel-record__block">
        <div className="kel-record__block-heading" data-reveal><span>02 / POWER</span><h3>Selected power-sector work</h3><span>As documented in the profile</span></div>
        <div className="kel-record__power">
          {powerExperience.map((item,index)=>(
            <article key={item.name} data-reveal style={{'--stagger':`${index*85}ms`}}>
              <span>{item.client} / {item.place}</span>
              <h4>{item.name}</h4>
              <p>{item.scope}</p>
              <small>{item.dates}</small>
            </article>
          ))}
        </div>
      </div>

      <div className="kel-record__block">
        <div className="kel-record__block-heading" data-reveal><span>03 / PRACTICE</span><h3>Engineering capabilities</h3></div>
        <div className="kel-record__services">
          {capabilities.map((item,index)=>(
            <article key={item.name} data-reveal style={{'--stagger':`${index*40}ms`}}>
              <span>/{String(index+1).padStart(2,'0')}</span><h4>{item.name}</h4><p>{item.details}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="kel-record__block kel-record__block--leadership">
        <div className="kel-record__block-heading" data-reveal><span>04 / PEOPLE</span><h3>Leadership</h3><span>As identified in company profile</span></div>
        <div className="kel-record__leaders">
          {leadership.map((person,index)=><div key={person.name} data-reveal style={{'--stagger':`${index*55}ms`}}><span>0{index+1}</span><strong>{person.name}</strong><small>{person.role}</small></div>)}
        </div>
      </div>
      <div className="kel-record__foot" data-reveal>
        <span>EST. {kel.established} / REGISTRATION NO. {kel.registration} / SERVICES NATIONWIDE</span>
        <a href="#contact">DISCUSS YOUR PROJECT <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  )
}
