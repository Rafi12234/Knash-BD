import useReveal from './useReveal'

const footerLinks = [
  { title: 'Explore', links: [
    ['Our approach', '#approach'],
    ['About Knash Engineers Limited', '#about'],
    ['Solar solutions', '#solutions'],
    ['Why choose KEL', '#benefits'],
    ['Engineering services', '#services'],
    ['Leadership & credentials', '#company'],
  ] },
  { title: 'Discover', links: [
    ['How we work', '#process'],
    ['Featured projects', '#projects'],
    ['Project portfolio', '#experience'],
    ['Clients & institutions', '#stories'],
    ['Get a consultation', '#contact'],
  ] },
]

export default function Footer() {
  const sectionRef = useReveal()
  const year = new Date().getFullYear()

  return (
    <footer className="knash-footer" id="footer" ref={sectionRef} aria-label="Knash Engineers Limited footer">
      <div className="footer-opening" data-reveal>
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
            <a href="tel:+880241063221">+88 02 41063221</a>
            <a href="tel:+880241063226">+88 02 41063226</a>
            <span>Saturday–Thursday, 9:00 AM–5:00 PM</span>
            <span>EPC · Importer · Supplier | Bangladesh</span>
            <a href="https://maps.app.goo.gl/9Qy5r9MmriUkt2be8" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
            <div className="footer-socials"><a href="https://www.facebook.com/profile.php?id=61597144946352" target="_blank" rel="noopener noreferrer">Facebook</a><a href="https://www.linkedin.com/in/knash-engineers-limited-kel-09596343a" target="_blank" rel="noopener noreferrer">LinkedIn</a></div>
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
        <span>Project photos supplied by KEL. Other visuals are illustrative.</span>
        <a href="#home">BACK TO TOP <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  )
}
