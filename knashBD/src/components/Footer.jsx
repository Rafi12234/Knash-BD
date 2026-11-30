import useReveal from './useReveal'

const footerLinks = [
  { title: 'Explore', links: [
    ['Our approach', '#approach'],
    ['About Knash Engineers Limited', '#about'],
    ['Solar solutions', '#solutions'],
    ['Why solar', '#benefits'],
  ] },
  { title: 'Discover', links: [
    ['How we work', '#process'],
    ['Featured projects', '#projects'],
    ['Full experience', '#experience'],
    ['Project stories', '#stories'],
    ['Get a consultation', '#contact'],
  ] },
]

export default function Footer() {
  const sectionRef = useReveal()
  const year = new Date().getFullYear()

  return (
    <footer className="knash-footer" id="footer" ref={sectionRef} aria-label="Knash Engineers Limited footer">
      <div className="footer-opening" data-reveal>
        <div className="footer-opening-label"><span className="footer-dot" /> ESTABLISHED 1983 / BANGLADESH</div>
        <p>Engineering a<br /><em>sustainable tomorrow.</em></p>
        <a href="#contact" className="footer-contact-arrow" aria-label="Get a solar consultation">
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="footer-middle">
        <div className="footer-manifesto" data-reveal>
          <a href="#home" className="footer-small-brand" aria-label="Knash Engineers Limited, back to the top">
            <img src="/kel-logo-dark.svg" className="footer-kel-logo" alt="" width="1242" height="937" loading="lazy" />
            <span className="footer-brand-legal">KNASH ENGINEERS LIMITED</span>
          </a>
          <p>Established in 1983. Conceptual planning, detailed design, supervision, EPC and solar engineering.</p>
          <address className="kel-footer-contact">
            House 55, Road 5, Dhanmondi R/A, Dhaka 1205, Bangladesh
            <a href="https://wa.me/8801323581251" target="_blank" rel="noopener noreferrer">+880 1323581251 (WhatsApp)</a>
            <a href="mailto:knashepc@gmail.com">knashepc@gmail.com</a>
            <a href="mailto:knashbd@yahoo.com">knashbd@yahoo.com</a>
            <a href="tel:+880241063219">+88 02 41063219</a>
            <span>Other office lines: +88 02 41063221 / 41063226</span>
            <span>Saturday–Thursday, 9:00 AM–5:00 PM</span>
          </address>
        </div>

        {footerLinks.map((group) => (
          <nav className="footer-link-group" key={group.title} aria-label={`${group.title} links`} data-reveal>
            <h2>{group.title}</h2>
            {group.links.map(([label, href]) => (
              <a key={href} href={href}>{label}<span aria-hidden="true">↗</span></a>
            ))}
          </nav>
        ))}
      </div>

      <div className="footer-bottom">
        <span>© {year} KNASH ENGINEERS LIMITED. ALL RIGHTS RESERVED.</span>
        <span>SOLAR PHOTOS & PROJECT DETAILS: KEL PROFILE · HERO FILM: VISUALISATION.</span>
        <a href="#home">BACK TO TOP <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  )
}
