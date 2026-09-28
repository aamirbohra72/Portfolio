import { useEffect, useState } from 'react'
import './App.css'
import dsaCertificate from '../Dsa-Certification-Scaler.png'
import hldCertificate from '../HLD-Certification-Scaler.png'
import springBootCertificate from '../Springboot-Certification-Scaler.png'
import sqlCertificate from '../Sql-Certification-Scaler.png'

/** Replace with your live Vercel URL (also update <link rel="canonical"> and og:url in index.html). */
const siteUrl = import.meta.env.VITE_SITE_URL || 'https://YOUR-DOMAIN.vercel.app'

const profile = {
  name: 'Aamir Bohra',
  role: 'Forward Deployed Engineer | Full-Stack Systems Builder',
  location: 'Indore, India',
  email: 'aamirbohra72@gmail.com',
  phone: '+91-9158047150',
  github: 'https://github.com/aamirbohra72',
  linkedin: 'https://www.linkedin.com/',
  portfolio: '',
  /** Add `resume.pdf` to `/public` and set to `/resume.pdf`, or leave empty to hide the button. */
  resumePdf: '',
  /** Optional: Calendly or scheduling link */
  calendly: '',
}

const navItems = [
  { href: '#impact', label: 'FDE lens' },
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
    title: 'Client-facing delivery',
    text:
      'I partner directly with engineering teams to turn ambiguous commerce requirements into production-ready features and integrations.',
  },
  {
    title: 'Platform-agnostic systems',
    text:
      'I design shared REST and GraphQL services across VTEX, Spryker, SFCC, Medusa, Kibo, and Shopify so teams can move faster without duplicated logic.',
  },
  {
    title: 'Cloud ownership',
    text:
      'From Terraform and AWS automation to RabbitMQ pipelines and production diagnostics, I own the path from infrastructure to measurable business outcome.',
  },
]

const skills = [
  'JavaScript',
  'TypeScript',
  'Java',
  'Python',
  'C++',
  'HTML',
  'CSS',
  'React',
  'React Native',
  'Redux',
  'Node.js',
  'Express.js',
  'Next.js',
  'Spring Boot',
  'Angular',
  'FastAPI',
  'Flask',
  'Django',
  'Docker',
  'Kubernetes',
  'AWS',
  'GCP',
  'Terraform',
  'RabbitMQ',
  'Kafka',
  'Microservices',
  'CI/CD',
  'LangGraph',
  'pgvector',
  'PostgreSQL',
  'MongoDB',
]

const skillGroups = [
  { label: 'Product', skills: ['JavaScript', 'TypeScript', 'React', 'React Native', 'Redux', 'Next.js', 'Angular', 'HTML', 'CSS'] },
  { label: 'Backend', skills: ['Java', 'Python', 'Node.js', 'Express.js', 'Spring Boot', 'FastAPI', 'Flask', 'Django', 'Microservices'] },
  { label: 'Cloud & delivery', skills: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'RabbitMQ', 'Kafka'] },
  { label: 'AI & data', skills: ['LangGraph', 'pgvector', 'PostgreSQL', 'MongoDB', 'Python', 'FastAPI'] },
]

const certifications = [
  { name: 'DSA Certification - Scaler', image: dsaCertificate },
  { name: 'HLD Certification - Scaler', image: hldCertificate },
  { name: 'Spring Boot Certification - Scaler', image: springBootCertificate },
  { name: 'SQL Certification - Scaler', image: sqlCertificate },
]

const education = {
  degree: 'M.Tech (ME)',
  school: 'MANIT Bhopal',
  detail: '9.0 CGPA · 2022',
}

const experience = [
  {
    company: 'Skillnet Solutions Inc',
    role: 'Forward Deployed Engineer',
    duration: 'Jun 2022 - Present',
    points: [
      'Provisioned a centralized AWS EC2 devbox with Tailscale and authored Terraform automation with EventBridge and Lambda, cutting monthly cloud costs by 15%.',
      'Architected platform-agnostic REST microservices across VTEX, Spryker, SFCC, Medusa, Kibo, and Shopify, reducing integration delivery time by 40%.',
      'Built high-throughput FastAPI and RabbitMQ pipelines with payload compression, improving throughput and contributing to a 20% increase in sales conversion.',
      'Designed and shipped checkout deductions, infinite-scroll discovery, reviews, ratings, and gift-card workflows from API design through production rollout.',
      'Built canonical routing and JSON-LD infrastructure that improved organic rankings by 12 positions and crawl efficiency by 45%.',
      'Created a shared Node.js service layer and SDK for catalog, cart, checkout, and pricing domains, accelerating feature delivery by 40%.',
      'Diagnosed cached GA4 order-tracking failures with DBeaver and restored accurate Google Ads and Meta conversion attribution.',
    ],
  },
]

const projects = [
  {
    name: 'Wilco Farmstore',
    context: 'Client delivery · Skillnet Solutions',
    link: 'https://www.farmstore.com/',
    summary:
      'Re-architected monorepo tooling, migrated repository infrastructure to GitLab, and built reporting, inventory, and vendor systems for cross-channel operations.',
    architecture: ['Commerce platform', 'Reporting + inventory', 'Vendor operations', 'Cross-channel workflows'],
    impact: ['Unified operational workflows across channels', 'Improved delivery and reporting for store teams'],
    stack: 'Angular, PostgreSQL, MySQL, Redis, Kubernetes, GraphQL, ArgoCD, Terraform, Helm, RabbitMQ',
    tags: ['Client delivery', 'Commerce', 'Platform'],
  },
  {
    name: 'Follett Higher Education',
    context: 'Client delivery · Skillnet Solutions',
    link: 'https://follett.com/',
    summary:
      'Replaced a monolith with independently deployable commerce microservices and an event-driven Kafka email service, cutting deployment overhead and checkout latency by 30%.',
    architecture: ['Commerce monolith', 'Spring Boot services', 'Kafka email events', 'AWS deployment'],
    impact: ['Reduced checkout latency by 30%', 'Enabled independently deployable services'],
    stack: 'Spring Boot, Spring Cloud, MySQL, Hibernate, Redis, Kafka, AWS Elastic Beanstalk, RDS, CloudWatch',
    tags: ['Microservices', 'Event-driven', 'AWS'],
  },
  {
    name: 'RAG Pipeline',
    context: 'AI systems · Personal build',
    link: 'https://github.com/aamirbohra72/RAG-Pipeline',
    summary:
      'Built a production-ready document Q&A platform with streaming, source citations, asynchronous ingestion, hybrid retrieval, and observable conversational workflows.',
    architecture: ['Async document ingestion', 'Chunk + embed', 'Hybrid retrieval', 'Streaming cited answers'],
    impact: ['Grounded answers with source citations', 'Observable ingestion and conversational workflows'],
    api: {
      path: '/api/v1/rag/query',
      requests: {
        document_qa: { question: 'What does the runbook say about secret rotation?', collection: 'engineering-docs' },
        hybrid_search: { query: 'database secret rotation', collection: 'engineering-docs', top_k: 5 },
      },
      response: {
        answer: 'Rotate secrets with the platform CLI, then redeploy services that consume the updated value.',
        citations: [
          { source: 'Secrets Rotation Runbook', score: 0.91 },
          { source: 'Staging Environment Guide', score: 0.84 },
        ],
        retrieval: 'hybrid',
      },
    },
    stack: 'FastAPI, Next.js, LangGraph, Celery, Redis, pgvector, ChromaDB, PyMuPDF, LangSmith',
    tags: ['AI systems', 'RAG', 'Backend'],
    featured: true,
  },
  {
    name: 'Yootube Joy',
    context: 'Mobile product · Personal build',
    link: 'https://play.google.com/store/apps/details?id=com.youtubeproject',
    summary:
      'Built a parental-control app for 5,000+ active users with secure authentication, RBAC, subscriptions, and real-time YouTube content filtering.',
    architecture: ['React Native app', 'Authentication + RBAC', 'Subscription billing', 'Realtime content filtering'],
    impact: ['Supporting 5,000+ active users', 'Secure access and subscription workflows'],
    stack: 'React Native, Redux Toolkit, Node.js, Express, Firebase, Razorpay',
    tags: ['Mobile', 'Payments'],
    linkLabel: 'Get on Play Store',
  },
  {
    name: 'DiagramAI',
    context: 'AI systems · Personal build',
    link: 'https://draw-app-web.onrender.com',
    summary:
      'Built Mistral-powered text-to-diagram and Mermaid-to-diagram pipelines with a live editable canvas and WebSocket collaboration.',
    architecture: ['Text prompt → Mistral', 'Mermaid parsing', 'Editable diagram canvas', 'WebSocket collaboration'],
    impact: ['Turned natural-language prompts into editable diagrams', 'Enabled collaborative editing in real time'],
    stack: 'TypeScript, React, Node.js, WebSockets, Mistral AI, Mermaid',
    tags: ['AI systems', 'Collaboration', 'Canvas'],
    featured: true,
  },
  {
    name: 'Competitive Programming Platform',
    context: 'Learning platform · Personal build',
    link: 'https://github.com/aamirbohra72/Competitive-Programming-Platform',
    summary:
      'Built an end-to-end learning and competition platform with contests, curated courses, practice flows, real-time verdicts, cached leaderboards, AI interviews, and visual algorithm tools.',
    architecture: ['Practice + course workflows', 'Contest submission judge', 'Cached live leaderboards', 'AI interview + algorithm tools'],
    impact: ['Connected learning, practice, and competition in one product', 'Added real-time verdicts and progress feedback'],
    stack: 'React, Node.js, Express, PostgreSQL, Redis, JWT, AI',
    tags: ['Product build', 'AI', 'Real-time'],
    featured: true,
  },
]

const competitiveProgrammingSlides = [
  {
    label: '01 / Dashboard',
    title: 'One home for learning and practice',
    text: 'Bring curated courses, practice flows, and contest activity together in a single learning platform.',
    metric: 'Courses + practice',
    metricLabel: 'connected learning paths',
    accent: 'green',
  },
  {
    label: '02 / Contests',
    title: 'From problem statement to verdict',
    text: 'Contest workflows connect problem solving and submissions with real-time verdicts.',
    metric: 'Real-time',
    metricLabel: 'submission verdicts',
    accent: 'orange',
  },
  {
    label: '03 / Leaderboard',
    title: 'Rankings built for a live experience',
    text: 'Cached leaderboards keep competitor standings responsive as users participate.',
    metric: 'Cached',
    metricLabel: 'leaderboard rankings',
    accent: 'blue',
  },
  {
    label: '04 / AI Interview',
    title: 'An additional way to practice',
    text: 'AI interview sessions extend the platform beyond contests and self-guided problem solving.',
    metric: 'AI-assisted',
    metricLabel: 'interview practice',
    accent: 'purple',
  },
  {
    label: '05 / Visual Algo',
    title: 'Make algorithms easier to inspect',
    text: 'Visual algorithm tools let learners follow the steps behind data structures and problem-solving techniques.',
    metric: 'Visual tools',
    metricLabel: 'algorithm learning',
    accent: 'cyan',
  },
  {
    label: '06 / Courses',
    title: 'Structured paths for focused learning',
    text: 'Curated courses complement open practice and contests with organized topic-by-topic learning.',
    metric: 'Curated',
    metricLabel: 'course content',
    accent: 'yellow',
  },
]

const impactStats = [
  { label: 'Cloud cost reduction', value: '15%' },
  { label: 'Integration delivery faster', value: '40%' },
  { label: 'Checkout latency reduction', value: '30%' },
  { label: 'Sales conversion increase', value: '20%' },
]

const profileSnapshots = {
  profile: {
    name: profile.name,
    role: 'Forward Deployed Engineer',
    company: 'Skillnet Solutions Inc',
    location: profile.location,
    focus: ['Customer-facing engineering', 'Commerce integrations', 'Cloud + AI systems'],
  },
  impact: {
    outcomes: Object.fromEntries(impactStats.map(({ label, value }) => [label, value])),
    delivery: ['Discovery → architecture → production', 'Platform-agnostic APIs', 'Owned operational outcomes'],
  },
}

function splitStack(stack) {
  return stack.split(',').map((s) => s.trim()).filter(Boolean)
}

function App() {
  const [activeCompetitiveProgrammingSlide, setActiveCompetitiveProgrammingSlide] = useState(0)
  const [ragRequestType, setRagRequestType] = useState('document_qa')
  const [showRagResponse, setShowRagResponse] = useState(false)
  const [activeProfileTab, setActiveProfileTab] = useState('profile')
  const [activeSkillGroup, setActiveSkillGroup] = useState(skillGroups[0].label)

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

  const videoProject = {
    name: 'Polymarket Clone',
    videoUrl: 'https://www.loom.com/share/d6dcbbd2b884429fb969e2b56473fd07',
  }
  const ragApi = projects.find((project) => project.api).api
  const ragProject = projects.find((project) => project.name === 'RAG Pipeline')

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
        'Forward Deployed Engineer building platform-agnostic integrations, AI systems, and reliable commerce infrastructure from discovery through production.',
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
          <div className="hero__layout">
            <div className="hero__copy">
              <p className="eyebrow">Forward Deployed Engineer</p>
              <span className="availability-pill" role="status">
                Open to FDE, solutions engineering & product engineering roles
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
                I work directly with customers and engineering teams to turn ambiguous requirements into
                reliable integrations, AI-enabled workflows, and measurable production outcomes.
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
            </div>
            <aside className="profile-terminal" aria-label="Interactive profile summary">
              <div className="profile-terminal__bar">
                <span className="terminal-lights" aria-hidden="true"><i /><i /><i /></span>
                <span>aamir@portfolio: ~/</span>
                <span className="profile-terminal__status"><i /> online</span>
              </div>
              <div className="profile-terminal__tabs" role="group" aria-label="Profile data view">
                {Object.keys(profileSnapshots).map((tab) => (
                  <button
                    className={`profile-terminal__tab${activeProfileTab === tab ? ' profile-terminal__tab--active' : ''}`}
                    type="button"
                    aria-pressed={activeProfileTab === tab}
                    key={tab}
                    onClick={() => setActiveProfileTab(tab)}
                  >
                    {tab}.json
                  </button>
                ))}
              </div>
              <pre
                className="profile-terminal__output"
                key={activeProfileTab}
              ><code>{JSON.stringify(profileSnapshots[activeProfileTab], null, 2)}</code></pre>
              <a
                className="profile-terminal__contact"
                href={ragProject.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>$ open_rag_pipeline</span><span aria-hidden="true">↗</span>
              </a>
            </aside>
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
            I operate at the boundary between customer context, product decisions, and production systems.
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
            I am a Forward Deployed Engineer at Skillnet Solutions who translates messy, real-world
            commerce problems into working systems. I partner directly with client engineering teams,
            design platform-agnostic APIs and microservices, and stay accountable through deployment,
            observability, and business impact. My toolkit spans cloud infrastructure, distributed systems,
            full-stack product delivery, and retrieval-augmented AI.
          </p>
        </section>

        <section className="section reveal" id="skills">
          <h2>Skills</h2>
          <p className="section-lede section-lede--tight">
            A broad implementation toolkit for customer-facing delivery, distributed systems, cloud operations, and AI products.
          </p>
          <div className="skill-tabs" role="group" aria-label="Filter skills by category">
            {skillGroups.map((group) => (
              <button
                className={`skill-tab${activeSkillGroup === group.label ? ' skill-tab--active' : ''}`}
                type="button"
                aria-pressed={activeSkillGroup === group.label}
                key={group.label}
                onClick={() => setActiveSkillGroup(group.label)}
              >
                {group.label}
                <span>{group.skills.length}</span>
              </button>
            ))}
          </div>
          <div className="chip-list">
            {skillGroups.find((group) => group.label === activeSkillGroup).skills.map((skill) => (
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
                {project.image ? (
                  <a
                    className="project-image-link"
                    href={project.videoUrl ?? project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Watch the ${project.name} demo`}
                  >
                    <img className="project-image" src={project.image} alt={`${project.name} demo preview`} />
                    <span className="project-image__play" aria-hidden="true">Play demo</span>
                  </a>
                ) : null}
                <div className="project-card__top">
                  <p className="project-context">{project.context}</p>
                  <h3>{project.name}</h3>
                  <ul className="project-tags" aria-label="Project tags">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
                <p className="project-summary">{project.summary}</p>
                <div className="project-detail-grid">
                  <div className="project-detail">
                    <h4>System flow</h4>
                    <ol>
                      {project.architecture.map((step) => <li key={step}>{step}</li>)}
                    </ol>
                  </div>
                  <div className="project-detail project-detail--impact">
                    <h4>Outcome</h4>
                    <ul>
                      {project.impact.map((outcome) => <li key={outcome}>{outcome}</li>)}
                    </ul>
                  </div>
                </div>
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
          <article className="api-workbench" aria-labelledby="rag-api-title">
            <div className="api-workbench__heading">
              <div>
                <p className="eyebrow">Interactive project demo · simulated response</p>
                <h3 id="rag-api-title">RAG Pipeline API</h3>
              </div>
              <span className="api-workbench__method">POST</span>
            </div>
            <code className="api-workbench__path">{ragApi.path}</code>
            <div className="api-workbench__modes" role="group" aria-label="Request example">
              {Object.keys(ragApi.requests).map((mode) => (
                <button
                  className={`api-mode${ragRequestType === mode ? ' api-mode--active' : ''}`}
                  type="button"
                  key={mode}
                  aria-pressed={ragRequestType === mode}
                  onClick={() => {
                    setRagRequestType(mode)
                    setShowRagResponse(false)
                  }}
                >
                  {mode}
                </button>
              ))}
            </div>
            <div className="api-workbench__panels">
              <div className="api-panel">
                <h4>Request body</h4>
                <pre><code>{JSON.stringify(ragApi.requests[ragRequestType], null, 2)}</code></pre>
              </div>
              <div className="api-panel">
                <div className="api-panel__topline">
                  <h4>Response</h4>
                  {showRagResponse ? <span className="api-workbench__status">200 OK · mock</span> : null}
                </div>
                {showRagResponse ? (
                  <pre><code>{JSON.stringify(ragApi.response, null, 2)}</code></pre>
                ) : (
                  <p className="api-panel__empty">Run the example to inspect a sample grounded answer.</p>
                )}
              </div>
            </div>
            <button
              className="api-workbench__run"
              type="button"
              aria-expanded={showRagResponse}
              onClick={() => setShowRagResponse((visible) => !visible)}
            >
              {showRagResponse ? 'Reset response' : 'Send mock request'}
              <span aria-hidden="true">{showRagResponse ? '↺' : '→'}</span>
            </button>
          </article>
          <article className="codeforces-carousel" aria-labelledby="competitive-programming-carousel-title">
            <div className="codeforces-carousel__intro">
              <p className="eyebrow">Product walkthrough</p>
              <h3 id="competitive-programming-carousel-title">Inside the Competitive Programming Platform</h3>
              <p>
                A learning and competition experience that brings practice, contests, and feedback into one platform.
              </p>
              <div className="carousel-controls">
                <button
                  className="carousel-control"
                  type="button"
                  aria-label="Previous Competitive Programming Platform screen"
                  onClick={() =>
                    setActiveCompetitiveProgrammingSlide(
                      (activeCompetitiveProgrammingSlide - 1 + competitiveProgrammingSlides.length) % competitiveProgrammingSlides.length,
                    )
                  }
                >
                  ←
                </button>
                <span className="carousel-count">
                  {String(activeCompetitiveProgrammingSlide + 1).padStart(2, '0')} / {String(competitiveProgrammingSlides.length).padStart(2, '0')}
                </span>
                <button
                  className="carousel-control"
                  type="button"
                  aria-label="Next Competitive Programming Platform screen"
                  onClick={() => setActiveCompetitiveProgrammingSlide((activeCompetitiveProgrammingSlide + 1) % competitiveProgrammingSlides.length)}
                >
                  →
                </button>
              </div>
              <div className="carousel-dots" aria-label="Choose Competitive Programming Platform screen">
                {competitiveProgrammingSlides.map((slide, index) => (
                  <button
                    className={`carousel-dot${index === activeCompetitiveProgrammingSlide ? ' carousel-dot--active' : ''}`}
                    type="button"
                    key={slide.label}
                    aria-label={`Show ${slide.label}`}
                    aria-pressed={index === activeCompetitiveProgrammingSlide}
                    onClick={() => setActiveCompetitiveProgrammingSlide(index)}
                  />
                ))}
              </div>
            </div>
            <div className={`codeforces-screen codeforces-screen--${competitiveProgrammingSlides[activeCompetitiveProgrammingSlide].accent}`}>
              <div className="codeforces-screen__topbar">
                <span className="codeforces-screen__logo">CP</span>
                <span>Competitive Programming Platform</span>
                <span className="codeforces-screen__status">Live</span>
              </div>
              <div className="codeforces-screen__body">
                <p className="codeforces-screen__label">{competitiveProgrammingSlides[activeCompetitiveProgrammingSlide].label}</p>
                <h4>{competitiveProgrammingSlides[activeCompetitiveProgrammingSlide].title}</h4>
                <p>{competitiveProgrammingSlides[activeCompetitiveProgrammingSlide].text}</p>
                <div className="codeforces-screen__metric">
                  <strong>{competitiveProgrammingSlides[activeCompetitiveProgrammingSlide].metric}</strong>
                  <span>{competitiveProgrammingSlides[activeCompetitiveProgrammingSlide].metricLabel}</span>
                </div>
                <div className="codeforces-screen__bars" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </article>
          <article className="video-showcase">
            <div className="video-showcase__copy">
              <p className="eyebrow">Watch the build</p>
              <h3>{videoProject?.name} walkthrough</h3>
              <p>
                See the prediction market interface and product flows in motion.
              </p>
              <a
                className="btn btn--outline"
                href={videoProject?.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Loom <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="video-frame">
              <iframe
                src="https://www.loom.com/embed/d6dcbbd2b884429fb969e2b56473fd07"
                title={`${videoProject?.name} walkthrough`}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>
          </article>
        </section>

        <section className="section reveal" id="certifications" aria-labelledby="certs-title">
          <h2 id="certs-title">Certifications</h2>
          <p className="section-lede section-lede--tight">
            Technical certifications across data structures, architecture, backend engineering, and SQL.
          </p>
          <ul className="cert-list">
            {certifications.map((certification) => (
              <li key={certification.name}>
                <a
                  className="cert-link"
                  href={certification.image}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={certification.image} alt={certification.name} />
                  <span>{certification.name}</span>
                </a>
              </li>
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
            <li>Won a hackathon by building an AI-powered virtual try-on system with Hugging Face and MediaPipe Pose Estimation, achieving 85%+ accuracy.</li>
            <li>
              Designed platform-agnostic microservices that reduced integration delivery time by 40% across six commerce platforms.
            </li>
            <li>Built and shipped systems spanning cloud cost automation, async pipelines, observability, and retrieval-augmented generation.</li>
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
