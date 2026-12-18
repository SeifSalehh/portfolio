import { useEffect, useRef, useState } from 'react'

const EMAIL = 'seifeldin077@gmail.com'
const CV = '/Seifeldin_Saleh_CV.pdf'

const tools = ['TypeScript', 'React', 'Next.js', 'Java', 'Spring Boot', 'Python', 'FastAPI', 'PostgreSQL', 'Supabase', 'Google Cloud', 'RAG', 'Agentic AI', 'Docker']

const receipt = [
  { qty: 1, item: 'Software Engineer, Deloitte ME', note: '2026 –' },
  { qty: 1, item: 'SWE Intern, Deloitte', note: '2025' },
  { qty: 1, item: 'Web Dev Intern, ECG Qatar', note: '2024' },
  { qty: 1, item: 'BSc Computer Science, Debrecen', note: '' },
  { qty: 3, item: 'Certifications', note: 'GCP, ADK, Cognigy' },
]

const experience = [
  {
    years: '2026 – now',
    role: 'Full Stack Software Engineer',
    org: 'Deloitte Middle East',
    text: 'Building AI products for clients across EMEA, including agentic tools and a RAG-based matching system. Developing the next phase of the internal Employee Portal and contributing to the Engineering Standards Initiative.',
  },
  {
    years: '2025',
    role: 'Software Engineering Intern',
    org: 'Deloitte',
    text: 'Built an Employee Portal used daily by 500+ staff for reservations, news, events and onboarding, with React, Spring Boot and PostgreSQL.',
  },
  {
    years: '2024',
    role: 'Web Development Intern',
    org: 'ECG Qatar',
    text: 'Delivered a MERN stack web app with a modular architecture and REST APIs, from requirements to deployment.',
  },
]

const projects = [
  {
    name: 'RAG chatbot for one-pagers',
    stack: 'Python, FastAPI, Streamlit, FAISS, PostgreSQL',
    text: 'Matches project requirements to candidate profiles with an explainable percentage score. Tested across 500+ one-pagers.',
    href: 'https://github.com/SeifSalehh/RAG-Chatbot-for-One-Pagers',
  },
  {
    name: 'KickCrew',
    stack: 'React, Spring Boot, MySQL, JWT',
    text: 'Football pitch booking with admin approval, real-time availability, and a wallet for top-ups and refunds. My graduation capstone.',
    href: 'https://github.com/SeifSalehh/KickCrew',
  },
  {
    name: 'FitTrack',
    stack: 'React Native, Supabase, Realtime',
    text: 'A mobile app that brings trainer and client workflows into one place: scheduling, programming and progress tracking.',
    href: null,
    note: 'Private, in development',
  },
  {
    name: 'EthFetch',
    stack: 'Node.js, Express, Web3.js, Etherscan API',
    text: 'Fetches wallet and block data from Ethereum and computes inflow and outflow across thousands of transactions per block.',
    href: 'https://github.com/SeifSalehh',
  },
]

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    if (reduced()) { els.forEach((el) => el.classList.add('in')); return }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } })
    }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function useScrollVars() {
  useEffect(() => {
    let raf = 0
    const set = () => {
      raf = 0
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      h.style.setProperty('--progress', max > 0 ? (h.scrollTop / max).toFixed(4) : 0)
      h.style.setProperty('--sy', h.scrollTop)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(set) }
    set()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [])
}

function useActiveSection(ids) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  return active
}

function Split({ text, className = '', delay = 0, step = 0.035 }) {
  let i = 0
  return (
    <span className={`split ${className}`} aria-label={text}>
      {text.split(' ').map((word, w) => (
        <span className="word" aria-hidden="true" key={w}>
          {word.split('').map((ch) => (
            <span className="ch" key={i} style={{ '--d': `${delay + (i++) * step}s` }}>{ch}</span>
          ))}
          {' '}
        </span>
      ))}
    </span>
  )
}

function Magnetic({ children, className, ...props }) {
  const ref = useRef(null)
  const move = (e) => {
    if (reduced()) return
    const r = ref.current.getBoundingClientRect()
    const x = e.clientX - (r.left + r.width / 2)
    const y = e.clientY - (r.top + r.height / 2)
    ref.current.style.transform = `translate(${x * 0.22}px, ${y * 0.32}px)`
  }
  const leave = () => { ref.current.style.transform = '' }
  return <a ref={ref} className={`mag ${className}`} onMouseMove={move} onMouseLeave={leave} {...props}>{children}</a>
}

function Barcode() {
  const bars = '3121411213221131213114122131121341121'.split('')
  return (
    <div className="barcode" aria-hidden="true">
      {bars.map((w, i) => (
        <span key={i} style={{ width: `${w}px`, opacity: i % 2 ? 0 : 1 }} />
      ))}
    </div>
  )
}

function Receipt() {
  const ref = useRef(null)
  const move = (e) => {
    if (reduced()) return
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.setProperty('--ry', `${px * 14}deg`)
    ref.current.style.setProperty('--rx', `${-py * 10}deg`)
    ref.current.style.setProperty('--gx', `${(px + 0.5) * 100}%`)
    ref.current.style.setProperty('--gy', `${(py + 0.5) * 100}%`)
  }
  const leave = () => {
    ref.current.style.setProperty('--ry', '0deg')
    ref.current.style.setProperty('--rx', '0deg')
  }
  return (
    <div className="slot" ref={ref} onMouseMove={move} onMouseLeave={leave}>
      <div className="tilt">
        <figure className="receipt" aria-label="Career summary printed as a receipt">
          <p className="r-head">SEIFELDIN SALEH</p>
          <p className="r-sub">Full-stack engineer</p>
          <div className="r-rule" />
          <div className="r-row r-cols"><span>QTY</span><span>ITEM</span><span /></div>
          {receipt.map((r, i) => (
            <div className="r-row r-line" style={{ '--d': `${1.1 + i * 0.12}s` }} key={r.item}>
              <span>{r.qty}</span>
              <span>{r.item}</span>
              <span>{r.note}</span>
            </div>
          ))}
          <div className="r-rule" />
          <div className="r-sum r-line" style={{ '--d': '1.8s' }}><span>Portal users a day</span><span>500+</span></div>
          <div className="r-sum r-line" style={{ '--d': '1.9s' }}><span>One-pagers matched</span><span>500+</span></div>
          <div className="r-total r-line" style={{ '--d': '2.05s' }}><span>STATUS</span><span className="blink">Building</span></div>
          <Barcode />
          <p className="r-thanks">Thank you for reading</p>
          <span className="glare" aria-hidden="true" />
        </figure>
      </div>
    </div>
  )
}

function Spot({ children }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return <li className="spot" onMouseMove={move}>{children}</li>
}

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  useReveal()
  useScrollVars()
  const active = useActiveSection(['experience', 'projects', 'about', 'contact'])
  const heroRef = useRef(null)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const heroMove = (e) => {
    if (reduced()) return
    const r = heroRef.current.getBoundingClientRect()
    heroRef.current.style.setProperty('--hx', `${e.clientX - r.left}px`)
    heroRef.current.style.setProperty('--hy', `${e.clientY - r.top}px`)
  }
  const link = (id, label) => <a href={`#${id}`} className={active === id ? 'is-active' : ''}>{label}</a>

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="progress" aria-hidden="true" />
      <header className={`nav ${scrolled ? 'nav-on' : ''}`}>
        <a href="#top" className="wordmark">Seifeldin Saleh</a>
        <nav aria-label="Main">
          {link('experience', 'Experience')}
          {link('projects', 'Projects')}
          {link('about', 'About')}
          {link('contact', 'Contact')}
          <a href={CV} className="nav-cv" download>CV</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top" ref={heroRef} onMouseMove={heroMove}>
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-copy">
            <h1 className="name">
              <Split text="Seifeldin" delay={0.15} step={0.045} /><br />
              <Split text="Saleh" delay={0.55} step={0.045} />
            </h1>
            <p className="intro fade-up" style={{ '--d': '0.95s' }}>
              Full-stack engineer at Deloitte Middle East. I build web and AI products end to end, from the database to the interface people use every day.
            </p>
            <div className="actions fade-up" style={{ '--d': '1.1s' }}>
              <Magnetic className="btn btn-solid" href={CV} download>Download CV</Magnetic>
              <Magnetic className="btn" href={`mailto:${EMAIL}`}>Email me</Magnetic>
            </div>
          </div>
          <Receipt />
        </section>

        <div className="marquee" aria-label="Tools I work with">
          <div className="marquee-track" aria-hidden="true">
            {[...tools, ...tools].map((t, i) => <span key={i}>{t}</span>)}
          </div>
          <p className="sr-only">{tools.join(', ')}</p>
        </div>

        <section className="experience" id="experience" aria-labelledby="exp-title">
          <h2 id="exp-title" className="h2 wipe" data-reveal><span>Experience</span></h2>
          <ol className="timeline" data-reveal>
            {experience.map((e, i) => (
              <li key={e.role + e.org} style={{ '--i': i }}>
                <span className="years">{e.years}</span>
                <div>
                  <h3>{e.role}, <span className="org">{e.org}</span></h3>
                  <p>{e.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="projects" id="projects" aria-labelledby="proj-title">
          <h2 id="proj-title" className="h2 wipe" data-reveal><span>Projects</span></h2>
          <ul className="proj-list" data-reveal>
            {projects.map((p, i) => (
              <Spot key={p.name}>
                <div className="proj-inner" style={{ '--i': i }}>
                  {p.href ? (
                    <a href={p.href} target="_blank" rel="noreferrer" className="proj-body">
                      <h3>{p.name}</h3>
                      <p className="stack">{p.stack}</p>
                      <p>{p.text}</p>
                      <span className="link">Code on GitHub</span>
                    </a>
                  ) : (
                    <div className="proj-body">
                      <h3>{p.name}</h3>
                      <p className="stack">{p.stack}</p>
                      <p>{p.text}</p>
                      <span className="private">{p.note}</span>
                    </div>
                  )}
                </div>
              </Spot>
            ))}
          </ul>
        </section>

        <section className="about" id="about" aria-labelledby="about-title">
          <div className="photo-wrap" data-reveal>
            <div className="photo">
              <img src="/work/seif.jpg" alt="Seifeldin Saleh" loading="lazy" width="533" height="450" />
            </div>
          </div>
          <div>
            <h2 id="about-title" className="h2 wipe" data-reveal><span>About</span></h2>
            <p className="fade-in" data-reveal>
              I studied computer science at the University of Debrecen in Hungary. At Deloitte I build AI tools and internal products for teams across EMEA. Outside work I build my own products, mostly around training and fitness.
            </p>
            <div className="lists fade-in" data-reveal>
              <div>
                <h3>Certifications</h3>
                <ul>
                  <li>Google Cloud Associate Cloud Engineer</li>
                  <li>Gemini ADK agent development</li>
                  <li>Cognigy</li>
                </ul>
              </div>
              <div>
                <h3>Tools I use most</h3>
                <ul>
                  <li>TypeScript, React, Next.js</li>
                  <li>Java, Spring Boot, Python, FastAPI</li>
                  <li>PostgreSQL, Supabase, Google Cloud</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="contact" id="contact">
        <h2 className="h2 wipe" data-reveal><span>Let’s talk</span></h2>
        <a className="email" href={`mailto:${EMAIL}`} aria-label={`Email ${EMAIL}`}>
          {EMAIL.split('').map((c, i) => (
            <span className="roll" key={i} style={{ '--i': i }} aria-hidden="true">
              <span>{c}</span><span>{c}</span>
            </span>
          ))}
        </a>
        <div className="socials">
          <a href="https://www.linkedin.com/in/seifeldin-saleh-24a091287/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/SeifSalehh" target="_blank" rel="noreferrer">GitHub</a>
          <a href={CV} download>CV (PDF)</a>
        </div>
        <p className="fine">© {new Date().getFullYear()} Seifeldin Saleh</p>
      </footer>
    </>
  )
}
