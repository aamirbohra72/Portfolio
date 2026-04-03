import { useEffect } from 'react'
import './App.css'

/** Replace with your live Vercel URL (also update <link rel="canonical"> and og:url in index.html). */
const siteUrl = import.meta.env.VITE_SITE_URL || 'https://YOUR-DOMAIN.vercel.app'

const profile = {
  name: 'Aamir Bohra',
  role: 'System Analyst | MERN STACK DEVELOPER',
  location: 'Indore, India',
  email: 'aamirbohra72@gmail.com',
  phone: '+91-9158047150',
  github: 'https://github.com/aamirbohra72',
  linkedin: 'https://www.linkedin.com/',
  portfolio: 'https://your-portfolio-link.com/',
  /** Add `resume.pdf` to `/public` and set to `/resume.pdf`, or leave empty to hide the button. */
  resumePdf: '',
  /** Optional: Calendly or scheduling link */
  calendly: '',
}

const navItems = [
  { href: '#impact', label: 'Impact' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#certifications', label: 'Certs' },
  { href: '#education', label: 'Education' },
  { href: '#highlights', label: 'Highlights' },
  { href: '#contact', label: 'Contact' },
]

const valueProps = [
  {
    title: 'E-commerce & headless',
    text:
      'Production experience on VTEX, Next.js, and Nuxt across PDP/PLP, checkout, and integrations—focused on conversion and maintainability.',
  },
  {
    title: 'Performance & scale',
    text:
      'Core Web Vitals, caching, GraphQL/API tuning, and SSR/ISR patterns proven at high concurrent traffic.',
  },
  {
    title: 'Shipping reliably',
    text:
      'Docker, Kubernetes, CI/CD, and observable production systems—with analytics, SEO, and guardrails built in.',
  },
]

const skills = [
  'JavaScript',
  'TypeScript',
  'Java',
  'Python',
  'React',
  'React Native',
  'Redux',
  'Node.js',
  'Express.js',
  'Next.js',
  'Spring Boot',
  'Docker',
  'Kubernetes',
  'AWS',
  'GCP',
  'Terraform',
  'PostgreSQL',
  'MongoDB',
]

const certifications = ['KIBO', 'VTEX', 'BigCommerce']

const education = {
  degree: 'M.Tech (ME)',
  school: 'MANIT Bhopal',
  detail: '9.0 CGPA · 2022',
}

const experience = [
  {
    company: 'Skillnet Solutions Inc',
    role: 'System Analyst',
    duration: 'Jun 2022 - Present',
    points: [
      'Architected headless e-commerce UIs with Nuxt.js, Next.js, VTEX, and Kubernetes for high-scale traffic.',
      'Improved Core Web Vitals and increased traffic and sales through lazy loading, code splitting, and optimization.',
      'Reduced API and UI latency with Redis LRU caching and GraphQL optimization.',
      'Built reusable microfrontend components for faster feature delivery across PLP, PDP, Cart, and Checkout.',
    ],
  },
]

const projects = [
  {
    name: 'Wilco Farmstore',
    link: 'https://www.farmstore.com/',
    summary:
      'Built a scalable headless commerce platform with microservices, improving deployment speed and uptime.',
    stack: 'Nuxt.js, Medusa.js, NestJS, Redis, Docker, Kubernetes, AWS EKS, Terraform',
    tags: ['Headless', 'Commerce', 'Cloud'],
  },
  {
    name: 'Bisco Industries',
    link: 'https://www.biscoind.com/',
    summary:
      'Boosted Core Web Vitals and SEO discoverability with caching, lazy loading, and metadata optimization.',
    stack: 'VTEX, Next.js, AWS Lambda, CloudFront, GA, GTM',
    tags: ['VTEX', 'Performance', 'SEO'],
  },
  {
    name: 'FleetFarm',
    link: 'https://www.fleetfarm.com/',
    summary:
      'Improved order workflows and analytics integrations while enhancing performance and security with Cloudflare.',
    stack: 'VTEX, Kibo OMS, Java, Cloudflare, GA, GTM',
    tags: ['OMS', 'Analytics'],
  },
  {
    name: 'Yootube Joy',
    link: 'https://play.google.com/store/apps/details?id=com.youtubeproject',
    summary:
      'Engineered a parental-control React Native app with RBAC, payments, and dynamic YouTube content filtering.',
    stack: 'React Native, Redux Toolkit, Node.js, Express, Firebase, Razorpay',
    tags: ['Mobile', 'Payments'],
    linkLabel: 'Get on Play Store',
  },
  {
    name: 'Excalidraw Clone',
    link: 'https://your-excalidraw-clone-link.com/',
    summary:
      'Built a collaborative drawing app with AI-assisted diagram generation using Mistral, plus Mermaid-powered flowchart rendering from text prompts.',
    stack: 'React, TypeScript, Canvas API, Mistral AI, Mermaid, Node.js',
    tags: ['AI', 'Canvas', 'Diagrams'],
    featured: true,
  },
  {
    name: 'Codeforces Clone',
    link: 'https://your-codeforces-clone-link.com/',
    summary:
      'Developed a competitive coding platform clone with contest flows, problem tracking, submissions, and a dynamic leaderboard system.',
    stack: 'React, Node.js, Express, PostgreSQL, Redis, JWT',
    tags: ['Competitive', 'Leaderboard', 'Backend'],
    featured: true,
  },
]

const impactStats = [
  { label: 'Core Web Vitals boost', value: '90%+' },
  { label: 'Latency reduction', value: '40%' },
  { label: 'Deploy failures reduced', value: '35%' },
  { label: 'Concurrent users supported', value: '50K+' },
]

function splitStack(stack) {
  return stack.split(',').map((s) => s.trim()).filter(Boolean)
}

function App() {
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible')
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    nodes.forEach((node) => io.observe(node))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const sameAs = [profile.linkedin, profile.github].filter(
      (u) => typeof u === 'string' && u.startsWith('http'),
    )
    if (profile.portfolio && !profile.portfolio.includes('your-portfolio')) {
      sameAs.push(profile.portfolio)
    }
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name,
      jobTitle: profile.role.split('|').pop()?.trim() || profile.role,
      email: profile.email,
      telephone: profile.phone,
      url: siteUrl,
      description:
        'MERN stack developer (MongoDB, Express, React, Node.js) focused on full-stack delivery, performance, and scalable web applications.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Indore',
        addressRegion: 'Madhya Pradesh',
        addressCountry: 'IN',
      },
      sameAs,
      knowsAbout: skills.slice(0, 12),
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: education.school,
      },
    }

    const id = 'jsonld-person'
    let el = document.getElementById(id)
    if (!el) {
      el = document.createElement('script')
      el.id = id
      el.type = 'application/ld+json'
      document.head.appendChild(el)
    }
    el.textContent = JSON.stringify(jsonLd)
  }, [])

  return (
    <div className="portfolio">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <nav className="site-nav" aria-label="Primary">
        <a className="site-nav__brand" href="#top" aria-label="Home">
          AB
        </a>
        <ul className="site-nav__links">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <main id="main">
        <header className="hero reveal reveal--hero" id="top">
          <div className="hero-grid" aria-hidden="true">
            <span className="hero-grid__cell" />
            <span className="hero-grid__cell" />
            <span className="hero-grid__cell" />
            <span className="hero-grid__cell" />
          </div>
          <div className="hero-glow" aria-hidden="true" />
          <p className="eyebrow">Senior-ready portfolio</p>
          <span className="availability-pill" role="status">
            Open to MERN stack & full-stack developer roles
          </span>
          <h1>
            <span className="name-gradient">{profile.name}</span>
          </h1>
          <p className="subtitle">{profile.role}</p>
          <p className="meta">
            {profile.location} ·{' '}
            <a className="meta-link" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>{' '}
            ·{' '}
            <a className="meta-link" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
              {profile.phone}
            </a>
          </p>
          <p className="hero-lede">
            I turn complex commerce requirements into fast, measurable customer experiences—production
            code, not slides.
          </p>
          <div className="hero-cta">
            <div className="hero-cta__row">
              <a className="btn btn--primary" href="#contact">
                Get in touch
                <span className="btn__chevron" aria-hidden="true">
                  ↓
                </span>
              </a>
              <a className="btn btn--outline" href="#projects">
                Selected work
              </a>
              {profile.calendly ? (
                <a
                  className="btn btn--outline"
                  href={profile.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Schedule a call
                </a>
              ) : null}
            </div>
            <ul className="hero-cta__social" aria-label="Profiles and files">
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              {profile.portfolio && !profile.portfolio.includes('your-portfolio') ? (
                <li>
                  <a href={profile.portfolio} target="_blank" rel="noopener noreferrer">
                    Portfolio site
                  </a>
                </li>
              ) : null}
              {profile.resumePdf ? (
                <li>
                  <a href={profile.resumePdf} download>
                    Resume PDF
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
          <div className="stats">
            {impactStats.map((stat) => (
              <article className="stat-card" key={stat.label}>
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </article>
            ))}
          </div>
        </header>

        <section className="section reveal" id="impact" aria-labelledby="impact-title">
          <h2 id="impact-title">How I create hiring impact</h2>
          <p className="section-lede">
            Recruiters and hiring managers skim fast—these are the outcomes I deliver on real products.
          </p>
          <div className="value-grid">
            {valueProps.map((item) => (
              <article className="value-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section reveal" id="about">
          <h2>About</h2>
          <p>
            I build high-performance, SEO-ready commerce experiences using React, Next.js, VTEX, and
            cloud-native tooling. I focus on scalable frontends, measurable business impact, and reliable
            production delivery—partnering with product, UX, and platform teams end to end.
          </p>
        </section>

        <section className="section reveal" id="skills">
          <h2>Skills</h2>
          <p className="section-lede section-lede--tight">
            Strongest in modern JavaScript/TypeScript frontends, commerce platforms, and cloud deployment.
          </p>
          <div className="chip-list">
            {skills.map((skill) => (
              <span key={skill} className="chip">
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="section reveal" id="experience">
          <h2>Experience</h2>
          {experience.map((item) => (
            <article className="card experience-card" key={item.company}>
              <div className="card-header">
                <h3>
                  {item.role} — {item.company}
                </h3>
                <span className="duration">{item.duration}</span>
              </div>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="section reveal" id="projects">
          <div className="section-head">
            <h2>Projects</h2>
            <p className="section-kicker">Production work and side projects</p>
          </div>
          <div className="projects">
            {projects.map((project) => (
              <article
                key={project.name}
                className={`card project-card${project.featured ? ' project-card--featured' : ''}`}
              >
                {project.featured ? <span className="featured-ribbon">Featured</span> : null}
                <div className="project-card__top">
                  <h3>{project.name}</h3>
                  <ul className="project-tags" aria-label="Project tags">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
                <p className="project-summary">{project.summary}</p>
                <div className="stack-chips" aria-label="Tech stack">
                  {splitStack(project.stack).map((tech) => (
                    <span key={tech} className="stack-chip">
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  className="project-link"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.linkLabel ?? 'View live'}
                  <span className="project-link__arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section reveal" id="certifications" aria-labelledby="certs-title">
          <h2 id="certs-title">Certifications</h2>
          <p className="section-lede section-lede--tight">
            Platform credentials that map directly to enterprise commerce delivery.
          </p>
          <ul className="cert-list">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>

        <section className="section reveal" id="education" aria-labelledby="edu-title">
          <h2 id="edu-title">Education</h2>
          <article className="edu-card">
            <h3>{education.degree}</h3>
            <p className="edu-school">{education.school}</p>
            <p className="edu-detail">{education.detail}</p>
          </article>
        </section>

        <section className="section highlights reveal" id="highlights">
          <h2>Highlights</h2>
          <ul>
            <li>Won hackathon building an AI-powered virtual try-on system.</li>
            <li>
              Designed platform-agnostic microservices that reduced integration setup from weeks to hours.
            </li>
            <li>M.Tech from MANIT Bhopal with 9.0 CGPA.</li>
          </ul>
        </section>

        <section className="section contact-section reveal" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Contact</h2>
          <p className="section-lede">
            Use email for the fastest reply, or reach out on LinkedIn. A sentence on the role and stack helps
            me respond with something useful—usually within one business day.
          </p>
          <div className="contact-grid">
            <a className="contact-card" href={`mailto:${profile.email}`}>
              <span className="contact-card__label">Email</span>
              <span className="contact-card__value">{profile.email}</span>
            </a>
            <a
              className="contact-card"
              href={`tel:${profile.phone.replace(/\s/g, '')}`}
            >
              <span className="contact-card__label">Phone</span>
              <span className="contact-card__value">{profile.phone}</span>
            </a>
            <a
              className="contact-card"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-card__label">LinkedIn</span>
              <span className="contact-card__value">Profile →</span>
            </a>
            <a
              className="contact-card"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-card__label">GitHub</span>
              <span className="contact-card__value">Repositories →</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          © {new Date().getFullYear()} {profile.name} · React · Vite · Ready for Vercel
        </p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App
