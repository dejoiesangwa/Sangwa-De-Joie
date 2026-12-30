import { type FormEvent, useEffect, useState } from 'react'
import {
  ArrowDown,
  BriefcaseBusiness,
  ChevronDown,
  CodeXml,
  ContactRound,
  ExternalLink,
  FileText,
  Globe2,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  Server,
  X,
} from 'lucide-react'
import { portfolio, type Project } from './content/portfolio'

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="section-label">{children}</p>
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false)
  const detailsId = `project-details-${index}`

  return (
    <article className="project-card">
      <div className={`project-visual visual-${(index % 3) + 1}`} aria-hidden="true">
        <span>{project.mark}</span>
        <div className="visual-grid" />
      </div>
      <div className="project-copy">
        <div className="project-meta">
          <span className="project-status"><span />{project.status}</span>
          <span>0{index + 1}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="tech-list" aria-label="Technologies">
          {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <button
          className="details-button"
          type="button"
          aria-expanded={open}
          aria-controls={detailsId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Hide project scope' : 'View planned project scope'}
          <ChevronDown size={16} className={open ? 'rotate' : ''} />
        </button>
        <div id={detailsId} className={`project-details ${open ? 'open' : ''}`}>
          <ul>
            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
          <p className="no-links">The features listed describe the intended scope.</p>
        </div>
      </div>
    </article>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [emailComposerOpened, setEmailComposerOpened] = useState(false)
  const { identity, contact, hero, about } = portfolio
  const nav = [
    ['About', 'about'],
    ['Focus', 'services'],
    ['Work', 'work'],
    ['Skills', 'skills'],
    ['Education', 'education'],
    ...(portfolio.certificates.length ? [['Certificates', 'certificates']] : []),
    ...(portfolio.experience.length ? [['Experience', 'experience']] : []),
    ['Contact', 'contact'],
  ]

  useEffect(() => {
    const close = () => setMenuOpen(false)
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [])

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const visitorEmail = String(data.get('email') ?? '').trim()
    const subject = String(data.get('subject') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const body = [
      `Hello ${identity.fullName},`,
      '',
      message,
      '',
      '—',
      `From: ${name}`,
      `Reply to: ${visitorEmail}`,
    ].join('\n')
    const query = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: contact.email,
      su: subject,
      body,
    })
    const gmailUrl = `https://mail.google.com/mail/?${query.toString()}`
    const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    setEmailComposerOpened(true)
    const gmailTab = window.open(gmailUrl, '_blank')
    if (gmailTab) {
      gmailTab.opener = null
    } else {
      window.location.href = mailtoUrl
    }
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label={`${identity.fullName} home`}>{identity.fullName}<span>.</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <button className="menu-button" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <div className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
          {nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </div>
      </header>

      <main id="top">
        <section className="hero section-pad">
          <div className="hero-copy">
            <div className="eyebrow"><span>{identity.location}</span></div>
            <h1>
              <span className="hero-greeting">{hero.greeting}</span>
              <span className="hero-role"><em>{identity.profession}</em></span>
            </h1>
            <p className="hero-intro">{hero.introduction}</p>
            <div className="hero-actions">
              <a className="primary-link" href="#contact">Let's talk</a>
            </div>
            <div className="social-row" aria-label="Social links">
              <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><ContactRound size={17} /><span>LinkedIn</span></a>
              <a href={`mailto:${contact.email}`} aria-label="Email"><Mail size={17} /><span>Email</span></a>
              <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub"><CodeXml size={17} /><span>GitHub</span></a>
            </div>
          </div>
          <div className="portrait-wrap">
            <div className="portrait-caption"><span>Portrait</span><span>{identity.portraitYear}</span></div>
            <div className="portrait-frame">
              <img src={identity.portrait} alt={`Portrait of ${identity.fullName}`} />
            </div>
            <p>{identity.portraitCaption}</p>
          </div>
        </section>

        <section className="manifesto-strip" aria-label="Engineering philosophy">
          <span>Engineering philosophy</span>
          <p>“{portfolio.philosophy}”</p>
        </section>

        <section className="about section-pad" id="about">
          <SectionLabel>About me</SectionLabel>
          <div className="about-grid">
            <h2>{about.heading}<br /><em>{about.emphasis}</em></h2>
            <div className="about-copy">
              {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <p className="about-belief">{about.belief}</p>
            </div>
          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="section-heading-row">
            <div><SectionLabel>Technical interests</SectionLabel><h2>Areas of focus</h2></div>
            <p>I am developing my skills in practical software for real-world needs.</p>
          </div>
          <div className="services-grid">
            {portfolio.services.map((service) => {
              const Icon = service.icon === 'web' ? Globe2 : service.icon === 'backend' ? Server : BriefcaseBusiness
              return <article className="service-card" key={service.title}><Icon aria-hidden="true" /><h3>{service.title}</h3><p>{service.description}</p></article>
            })}
          </div>
        </section>

        <section className="work section-pad" id="work">
          <div className="section-heading-row">
            <div><SectionLabel>Projects</SectionLabel><h2>Featured work</h2></div>
            <p>My current project and a proposed system, with their status and planned scope.</p>
          </div>
          <div className="projects-grid">
            {portfolio.projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
          </div>
        </section>

        <section className="skills section-pad" id="skills">
          <div className="section-heading-row">
            <div><SectionLabel>Technical toolkit</SectionLabel><h2>Skills & capabilities</h2></div>
            <p>Technologies and tools I have worked with, together with skills I am currently developing.</p>
          </div>
          <div className="skills-grid">
            {portfolio.skillGroups.map((group) => (
              <article className={`skill-group ${group.primary ? '' : 'skill-group-developing'}`} key={group.title}>
                <div className="skill-group-heading">
                  <h3>{group.title}</h3>
                  {!group.primary && <span>In development</span>}
                </div>
                <ul className="skill-list">
                  {group.skills.map((name) => <li key={name}>{name}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="education section-pad" id="education">
          <SectionLabel>Education journey</SectionLabel>
          <div className="education-grid">
            <div>
              <h2>Learning the foundations.<br /><em>Building toward impact.</em></h2>
              <p className="education-intro">A growing academic foundation in software engineering, shaped by curiosity and hands-on practice.</p>
            </div>
            <div className="timeline">
              {portfolio.education.map((item) => (
                <article className={`timeline-item ${item.status ? 'current' : ''}`} key={`${item.period}-${item.title}`}>
                  <span className="timeline-marker" />
                  <p className="timeline-date">{item.period}</p>
                  <h3>{item.title}</h3>
                  <p>{item.detail.split('\n').map((line, index) => <span key={line}>{index > 0 && <br />}{line}</span>)}</p>
                  {item.status && <span className="timeline-status">{item.status}</span>}
                </article>
              ))}
            </div>
          </div>
        </section>

        {portfolio.certificates.length > 0 && (
          <section className="certificates section-pad" id="certificates" aria-labelledby="certificates-title">
            <h2 id="certificates-title">Certificates</h2>
            <div className="certificates-grid">
              {portfolio.certificates.map((certificate) => (
                <article className="certificate-card" key={`${certificate.issuer}-${certificate.title}`}>
                  <div className="certificate-preview">
                    <img src={certificate.preview} alt={`${certificate.title} certificate from ${certificate.issuer}`} loading="lazy" />
                  </div>
                  <div className="certificate-info">
                    <p className="certificate-issuer">{certificate.issuer}</p>
                    <h3>{certificate.title}</h3>
                    <p className="certificate-date">Issued {certificate.issued}</p>
                    <div className="certificate-actions">
                      <a href={certificate.pdf} target="_blank" rel="noreferrer"><FileText size={16} aria-hidden="true" /> View certificate (PDF)</a>
                      <a href={certificate.verificationUrl} target="_blank" rel="noreferrer"><ExternalLink size={16} aria-hidden="true" /> Verify credential</a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {portfolio.experience.length > 0 && (
          <section className="education section-pad" id="experience">
            <SectionLabel>Work experience</SectionLabel>
            <div className="education-grid">
              <div><h2>Experience that shaped<br /><em>how I build.</em></h2></div>
              <div className="timeline">
                {portfolio.experience.map((item) => (
                  <article className="timeline-item" key={`${item.period}-${item.title}`}>
                    <span className="timeline-marker" />
                    <p className="timeline-date">{item.period}</p>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                    {item.status && <span className="timeline-status">{item.status}</span>}
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="learning section-pad" aria-labelledby="learning-title">
          <div className="learning-heading">
            <SectionLabel>Currently learning</SectionLabel>
            <h2 id="learning-title">Expanding the toolkit.</h2>
          </div>
          <div className="learning-list">
            {portfolio.learning.map((item, index) => (
              <div key={item}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p></div>
            ))}
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="contact-top">
            <div><SectionLabel>Get in touch</SectionLabel><h2>Let's build something<br /><em>useful.</em></h2></div>
            <p>{portfolio.contactIntro}</p>
          </div>
          <div className="contact-body">
            <form className="contact-form" action={`mailto:${contact.email}`} method="GET" onSubmit={handleContactSubmit}>
              <div className="form-row">
                <label>
                  <span>Name</span>
                  <input type="text" name="name" placeholder="Your name" autoComplete="name" required />
                </label>
                <label>
                  <span>Email</span>
                  <input type="email" name="email" placeholder="you@example.com" autoComplete="email" required />
                </label>
              </div>
              <label>
                <span>Subject</span>
                <input type="text" name="subject" placeholder="What would you like to discuss?" required />
              </label>
              <label>
                <span>Message</span>
                <textarea name="message" rows={6} placeholder="Write your message here..." required />
              </label>
              <button className="submit-button" type="submit">Open Gmail compose</button>
              <div className={`form-status ${emailComposerOpened ? 'success' : ''}`} role="status" aria-live="polite">
                <p>{emailComposerOpened
                  ? 'Gmail should now be open with the message filled in. Review it and press Send.'
                  : <>This opens Gmail with everything filled in. Prefer another email app? <a href={`mailto:${contact.email}`}>Use your default email app.</a></>}</p>
              </div>
            </form>
            <div className="contact-links">
              <a href={`mailto:${contact.email}`}><span><Mail />Email</span><strong>{contact.email}</strong></a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer"><span><ContactRound />LinkedIn</span><strong>{contact.linkedinLabel}</strong></a>
              <a href={contact.github} target="_blank" rel="noreferrer"><span><CodeXml />GitHub</span><strong>{contact.githubLabel}</strong></a>
              <a href={`tel:${contact.phone}`}><span><Phone />Phone</span><strong>{contact.phoneDisplay}</strong></a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#top">{identity.fullName}<span>.</span></a>
        <p>Designed and built with intention in {identity.location}.</p>
        <div><MapPin size={15} /> {identity.location}</div>
      </footer>
    </div>
  )
}

export default App
