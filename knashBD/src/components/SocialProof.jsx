import { useEffect, useRef, useState } from 'react'
import useReveal from './useReveal'
import { institutions } from '../data/companyProfile'

const stories = [
  {id:'muns',number:'01',category:'MUNSHIGANJ / 25 kWp / INSTALLED',title:'A rooftop system, commissioned.',description:'On-grid rooftop solar including feasibility, drawing, design, cost estimation, supply, installation, testing and commissioning.',image:'/media/kel-munshiganj-rooftop.webp',alt:'Original Munshiganj rooftop installation photograph in KEL company profile',footing:'25 kWp / ROOFTOP'},
  {id:'feni',number:'02',category:'FULGAZI, FENI / 5 kWp / INSTALLED',title:'Solar for a school.',description:'Fulgazi Government Pilot High School: design, cost estimation, supply, installation, testing and commissioning of an on-grid rooftop solar system.',image:'/media/kel-feni-5kwp-02.webp',alt:'Original photograph of solar inverter and electrical equipment installed at the Feni rooftop solar project',footing:'5 kWp / ON-GRID'},
  {id:'bma',number:'03',category:'BMA / 5,000 kWp / FEASIBILITY STUDY',title:'Engineering the early decisions.',description:'Feasibility study for a proposed rooftop solar system at Bangladesh Military Academy. The quoted capacity is not an installed capacity.',image:'/media/kel-engineering-plans.webp',alt:'General planning photograph from KEL company profile, not the BMA site',footing:'ROOFTOP FEASIBILITY'},
  {id:'land',number:'04',category:'MUNSHIGANJ / GROUND-MOUNTED STUDIES',title:'Planning for open land.',description:'Feasibility studies for 10 MWp and 2 MWp land-based solar plants in Munshiganj. These figures describe proposed study capacities.',image:'/media/kel-engineering-plans.webp',alt:'General engineering planning photograph, not a completed ground-mount site',footing:'10 MWp + 2 MWp / STUDIES'},
]

function Arrow({direction}) { return (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
    <path d={direction === 'previous' ? 'M19 12H5m0 0 6-6m-6 6 6 6' : 'M5 12h14m0 0-6-6m6 6-6 6'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)}

export default function SocialProof() {
  const sectionRef=useReveal()
  const carouselRef=useRef(null)
  const [active,setActive]=useState(0)
  const [paused,setPaused]=useState(false)
  const [visible,setVisible]=useState(false)
  const current=stories[active]
  useEffect(()=>{
    const el=carouselRef.current
    if(!el || !('IntersectionObserver' in window)) return undefined
    const obs=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.2})
    obs.observe(el)
    return ()=>obs.disconnect()
  },[])
  useEffect(()=>{
    if(paused||!visible||window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer=window.setInterval(()=>setActive(v=>(v+1)%stories.length),7600)
    return ()=>window.clearInterval(timer)
  },[paused,visible])
  const move=(dir)=>setActive(v=>(v+dir+stories.length)%stories.length)
  return (
    <section id="stories" className="proof-section" aria-labelledby="proof-heading" ref={sectionRef}>
      <div className="section-overline proof-overline" data-reveal>
        <span className="index-mark"><span className="index-mark__cross">+</span> OUR DOCUMENTED WORK</span>
        <span className="overline-right">09 / SELECTED ASSIGNMENTS & INSTITUTIONS</span>
      </div>
      <div className="proof-intro" data-reveal>
        <h2 id="proof-heading">Experience<br />with a <em>record.</em></h2>
        <div className="proof-intro-aside">
          <span className="proof-aside-rule" aria-hidden="true" />
          <span className="proof-eyebrow">PROJECT SCOPE / YEAR / LOCATION</span>
          <p>A selection of KEL’s published solar assignments, including commissioned installations and clearly identified feasibility studies.</p>
        </div>
      </div>
      <div className="proof-carousel" role="region" aria-roledescription="carousel" aria-label="Solar project experience from KEL company profile" ref={carouselRef}
        onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}
        onFocusCapture={()=>setPaused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setPaused(false)}} >
        <div className="proof-picture">
          {stories.map((story,index)=><img key={story.id} src={story.image} alt={story.alt} width="493" height="376" loading="lazy"
            className={`proof-picture-img ${active===index?'proof-picture-img--active':''}`} aria-hidden={active!==index} />)}
          <span className="proof-picture-shade" aria-hidden="true" />
          <div className="proof-picture-corners" aria-hidden="true"/>
          <div className="proof-picture-top" aria-hidden="true"><span>KEL / COMPANY PROFILE</span><span>{current.number} — 04</span></div>
          <div className="proof-picture-bottom" aria-hidden="true"><span>{current.footing}</span><span>↗</span></div>
        </div>
        <div className="proof-narrative">
          <div className="proof-narrative-upper"><span>DOCUMENTED PROJECT SCOPE / NOT A TESTIMONIAL</span><span className="proof-star" aria-hidden="true">✳</span></div>
          <div className="proof-narrative-content" key={current.id} aria-live="polite" aria-atomic="true">
            <span className="proof-narrative-category">{current.category}</span>
            <h3>{current.title}</h3>
            <p>{current.description}</p>
          </div>
          <div className="proof-narrative-bottom">
            <span className="proof-slide-number"><strong>{String(active+1).padStart(2,'0')}</strong><span> / 04</span></span>
            <div className="proof-controls">
              <button type="button" onClick={()=>move(-1)} aria-label="Previous assignment"><Arrow direction="previous"/></button>
              <button type="button" onClick={()=>move(1)} aria-label="Next assignment"><Arrow direction="next"/></button>
            </div>
          </div>
          <div className="proof-slide-progress" aria-label="Select project">
            {stories.map((story,index)=><button key={story.id} type="button"
              className={index===active?'proof-progress-segment proof-progress-segment--active':'proof-progress-segment'}
              onClick={()=>setActive(index)} aria-label={`View ${story.category}`} aria-pressed={index===active}><span/></button>)}
          </div>
        </div>
      </div>
      <div className="proof-client-rail" data-reveal>
        <div className="proof-rail-meta"><span className="proof-rail-dash"/> INSTITUTIONS SERVED / COMPANY PROFILE</div>
        <div className="proof-logo-viewport" aria-label="Institutions listed in the KEL company profile">
          <div className="proof-logo-track">
            {[0,1].map(copy=><div className="proof-logo-set" key={copy} aria-hidden={copy===1}>
              {institutions.map(item=><div className="proof-demo-brand" key={item.name} role="group" aria-label={item.name}>
                <span className="proof-demo-icon" aria-hidden="true"><span className="proof-demo-monogram">{item.abbr}</span></span>
                <span className="proof-demo-brand-copy"><span className="proof-demo-wordmark">{item.name}</span><span className="proof-demo-origin">INSTITUTION LISTED IN KEL PROFILE</span></span>
              </div>)}
            </div>)}
          </div>
        </div>
        <p className="proof-verification-note">The five organisations above are identified as institutions served in KEL's company profile. These are text references, not endorsements, testimonials or authorized third-party logos.</p>
      </div>
      <div className="proof-endnote" data-reveal><span>PROFILE DOCUMENTED / NOVEMBER 2026</span><a href="#projects">VIEW THE SOLAR PORTFOLIO <span aria-hidden="true">↗</span></a></div>
    </section>
  )
}
