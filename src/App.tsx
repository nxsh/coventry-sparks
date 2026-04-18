import { useState } from 'react'
import './App.css'

const PHONE = '07738603011'
const PHONE_DISPLAY = '07738 603 011'
const TEL_LINK = `tel:${PHONE}`

const services = [
  { icon: '/icons/rewiring.svg', title: 'Rewiring', desc: 'Full and partial house rewiring to current regulations' },
  { icon: '/icons/fuseboard.svg', title: 'Fuse Board Upgrades', desc: 'Consumer unit replacements for improved safety' },
  { icon: '/icons/fault.svg', title: 'Fault Finding', desc: 'Diagnostic testing to locate and resolve electrical faults' },
  { icon: '/icons/ev.svg', title: 'EV Charger Installation', desc: 'Home electric vehicle charging point installation' },
  { icon: '/icons/lighting.svg', title: 'Lighting', desc: 'Indoor, outdoor, and decorative lighting design and fitting' },
  { icon: '/icons/pat.svg', title: 'PAT Testing', desc: 'Portable appliance testing for homes and businesses' },
  { icon: '/icons/emergency.svg', title: 'Emergency Callouts', desc: '24/7 emergency electrical repair service' },
  { icon: '/icons/smart.svg', title: 'Smart Home Installation', desc: 'Smart switches, thermostats, and automation systems' },
]

const reasons = [
  { title: 'Fast Response', desc: 'Quick turnaround on quotes and same-day availability when possible.' },
  { title: 'Competitive Prices', desc: 'Fair, transparent pricing with no hidden costs or surprises.' },
  { title: 'Fully Qualified', desc: 'Certified and accredited to carry out all types of electrical work.' },
  { title: 'Free Quotes', desc: 'No-obligation estimates for any domestic or commercial job.' },
  { title: 'Fully Insured', desc: 'Comprehensive public liability insurance for your peace of mind.' },
  { title: 'Local to Coventry', desc: 'Based in Coventry, serving the local community with pride.' },
]

const areas = ['Coventry', 'Warwickshire', 'Solihull', 'Rugby', 'Leamington Spa', 'Nuneaton', 'Bedworth']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-inner">
          <div className="nav-logo">
            Coventry<span>Sparks</span>
          </div>
          <button
            className="nav-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? '\u2715' : '\u2630'}
          </button>
          <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
            <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
            <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
            <li><a href="#why-us" onClick={() => setMenuOpen(false)}>Why Us</a></li>
            <li><a href="#areas" onClick={() => setMenuOpen(false)}>Areas</a></li>
            <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
            <li><a href={TEL_LINK} className="nav-cta">Call Now</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">Professional Electrician - Coventry</span>
          <h1>
            Your Trusted Local <span>Electrician</span> in Coventry
          </h1>
          <p className="hero-tagline">
            Qualified, insured, and experienced. From rewiring and fuse board upgrades to EV charger installation and emergency callouts -- reliable electrical services you can count on.
          </p>
          <div className="hero-buttons">
            <a href={TEL_LINK} className="btn btn-primary">
              Call Now - {PHONE_DISPLAY}
            </a>
            <a href="#services" className="btn btn-outline">
              View Services
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-alt" id="services">
        <div className="section">
          <h2 className="section-title">Our Services</h2>
          <div className="accent-bar"></div>
          <p className="section-subtitle">
            Comprehensive electrical services for domestic and commercial properties
          </p>
          <div className="services-grid">
            {services.map((s) => (
              <div className="service-card" key={s.title}>
                <span className="service-icon">
                  <ServiceIcon name={s.title} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about">
        <div className="section">
          <h2 className="section-title">About Us</h2>
          <div className="accent-bar"></div>
          <div className="about-content">
            <p>
              We are a self-employed electrical contractor based in Coventry, providing high-quality electrical services to homeowners and businesses across the West Midlands and Warwickshire.
            </p>
            <p>
              With years of hands-on experience, we deliver safe, compliant, and reliable electrical work to the highest standards. Fully qualified, certified, and insured -- we take pride in every job, big or small.
            </p>
            <div className="about-stats">
              <div className="about-stat">
                <span className="about-stat-number">10+</span>
                <span className="about-stat-label">Years Experience</span>
              </div>
              <div className="about-stat">
                <span className="about-stat-number">500+</span>
                <span className="about-stat-label">Jobs Completed</span>
              </div>
              <div className="about-stat">
                <span className="about-stat-number">100%</span>
                <span className="about-stat-label">Fully Insured</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-alt" id="why-us">
        <div className="section">
          <h2 className="section-title">Why Choose Us</h2>
          <div className="accent-bar"></div>
          <p className="section-subtitle">
            Dependable electrical services backed by quality and trust
          </p>
          <div className="reasons-grid">
            {reasons.map((r) => (
              <div className="reason-card" key={r.title}>
                <div className="reason-icon">
                  <ReasonIcon name={r.title} />
                </div>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section id="areas">
        <div className="section">
          <h2 className="section-title">Service Area</h2>
          <div className="accent-bar"></div>
          <p className="section-subtitle">
            Proudly serving Coventry and surrounding areas
          </p>
          <div className="area-list">
            {areas.map((area) => (
              <span className={`area-tag${area === 'Coventry' ? ' primary' : ''}`} key={area}>
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section-alt" id="contact">
        <div className="section">
          <h2 className="section-title">Get In Touch</h2>
          <div className="accent-bar"></div>
          <div className="contact-box">
            <p>Ready to book or need a free quote? Give us a call.</p>
            <div className="contact-phone">
              <a href={TEL_LINK}>{PHONE_DISPLAY}</a>
            </div>
            <div className="contact-hours">
              <div className="contact-hours-row">
                <span className="day">Monday - Friday</span>
                <span className="time">7:00 AM - 6:00 PM</span>
              </div>
              <div className="contact-hours-row">
                <span className="day">Saturday</span>
                <span className="time">8:00 AM - 2:00 PM</span>
              </div>
              <div className="contact-hours-row emergency">
                <span className="day">Emergency</span>
                <span className="time">24/7</span>
              </div>
            </div>
            <a href={TEL_LINK} className="btn btn-primary">
              Call Now
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <a href={TEL_LINK} className="footer-phone">{PHONE_DISPLAY}</a>
          <span className="footer-text">Serving Coventry &amp; Warwickshire</span>
          <span className="footer-text">
            &copy; {new Date().getFullYear()} CoventrySparks. All rights reserved.
          </span>
        </div>
      </footer>
    </>
  )
}

/* ===== SVG Icon Components ===== */

function ServiceIcon({ name }: { name: string }) {
  const color = '#3b82f6'
  switch (name) {
    case 'Rewiring':
      return (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v6l3-3" /><path d="M12 8l-3-3" /><path d="M12 22v-6l3 3" /><path d="M12 16l-3 3" /><circle cx="12" cy="12" r="2" />
        </svg>
      )
    case 'Fuse Board Upgrades':
      return (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" /><line x1="9" y1="3" x2="9" y2="21" /><line x1="15" y1="3" x2="15" y2="21" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="3" y1="15" x2="21" y2="15" />
        </svg>
      )
    case 'Fault Finding':
      return (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /><line x1="11" y1="8" x2="11" y2="14" /><line x1="8" y1="11" x2="14" y2="11" />
        </svg>
      )
    case 'EV Charger Installation':
      return (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 18H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4l2 3h6l2-3h4a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-2" />
          <path d="M13 11l-2 4h4l-2 4" />
        </svg>
      )
    case 'Lighting':
      return (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18h6" /><path d="M10 22h4" /><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
        </svg>
      )
    case 'PAT Testing':
      return (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 3H5a2 2 0 0 0-2 2v4" /><path d="M15 3h4a2 2 0 0 1 2 2v4" /><path d="M9 21H5a2 2 0 0 1-2-2v-4" /><path d="M15 21h4a2 2 0 0 0 2-2v-4" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      )
    case 'Emergency Callouts':
      return (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      )
    case 'Smart Home Installation':
      return (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z" /><path d="M9 22V12h6v10" />
        </svg>
      )
    default:
      return null
  }
}

function ReasonIcon({ name }: { name: string }) {
  const color = '#3b82f6'
  switch (name) {
    case 'Fast Response':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
        </svg>
      )
    case 'Competitive Prices':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      )
    case 'Fully Qualified':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      )
    case 'Free Quotes':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      )
    case 'Fully Insured':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      )
    case 'Local to Coventry':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
        </svg>
      )
    default:
      return null
  }
}

export default App
