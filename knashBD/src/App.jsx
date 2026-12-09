import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustStrip from './components/TrustStrip'
import About from './components/About'
import Solutions from './components/Solutions'
import Benefits from './components/Benefits'
import Process from './components/Process'
import Projects from './components/Projects'
import SocialProof from './components/SocialProof'
import Consultation from './components/Consultation'
import Footer from './components/Footer'
import CompanyDetails from './components/CompanyDetails'
import Services from './components/Services'
import CompanyRecord from './components/CompanyRecord'
import './App.css'
import './sections.css'
import './phase4.css'
import './photography.css'
import './about-cinematic.css'
import './solutions-overlay.css'
import './projects.css'
import './projects-gallery.css'
import './how-work-premium.css'
import './social-proof.css'
import './contact-footer.css'
import './kel-branding.css'
import './company-profile.css'
import './why-solar.css'
import './content-cleanup.css'
import './company-content.css'

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustStrip />
        <About />
        <CompanyDetails />
        <Solutions />
        <Services />
        <Benefits />
        <Process />
        <Projects />
        <CompanyRecord />
        <SocialProof />
        <Consultation />
      </main>
      <Footer />
    </>
  )
}

export default App
