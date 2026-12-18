import { useEffect, useState } from 'react'

const EMAIL = 'seifeldin077@gmail.com'
const CV = '/Seifeldin_Saleh_CV.pdf'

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
  return (
    <div className="slot">
      <figure className="receipt" aria-label="Career summary printed as a receipt">
        <p className="r-head">SEIFELDIN SALEH</p>
        <p className="r-sub">Full-stack engineer</p>
        <div className="r-rule" />
        <div className="r-row r-cols"><span>QTY</span><span>ITEM</span><span /></div>
        {receipt.map((r) => (
          <div className="r-row" key={r.item}>
            <span>{r.qty}</span>
            <span>{r.item}</span>
            <span>{r.note}</span>
          </div>
        ))}
        <div className="r-rule" />
        <div className="r-sum"><span>Portal users a day</span><span>500+</span></div>
        <div className="r-sum"><span>One-pagers matched</span><span>500+</span></div>
        <div className="r-total"><span>STATUS</span><span>Building</span></div>
        <Barcode />
        <p className="r-thanks">Thank you for reading</p>
      </figure>
    </div>
  )
}

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={`nav ${scrolled ? 'nav-on' : ''}`}>
        <a href="#top" className="wordmark">Seifeldin Saleh</a>
        <nav aria-label="Main">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <a href={CV} className="nav-cv" download>CV</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-copy">
            <h1 className="name">Seifeldin<br />Saleh</h1>
            <p className="intro">
              Full-stack engineer at Deloitte Middle East. I build web and AI products end to end, from the database to the interface people use every day.
            </p>
            <div className="actions">
              <a className="btn btn-solid" href={CV} download>Download CV</a>
              <a className="btn" href={`mailto:${EMAIL}`}>Email me</a>
            </div>
          </div>
          <Receipt />
        </section>

        <section className="experience" id="experience" aria-labelledby="exp-title">
          <h2 id="exp-title" className="h2">Experience</h2>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.role + e.org}>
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
          <h2 id="proj-title" className="h2">Projects</h2>
          <ul className="proj-list">
            {projects.map((p) => (
              <li key={p.name}>
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noreferrer">
                    <h3>{p.name}</h3>
                    <p className="stack">{p.stack}</p>
                    <p>{p.text}</p>
                    <span className="link">Code on GitHub</span>
                  </a>
                ) : (
                  <div className="proj-static">
                    <h3>{p.name}</h3>
                    <p className="stack">{p.stack}</p>
                    <p>{p.text}</p>
                    <span className="private">{p.note}</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="about" aria-labelledby="about-title">
          <img src="/work/seif.jpg" alt="Seifeldin Saleh" loading="lazy" width="533" height="800" />
          <div>
            <h2 id="about-title" className="h2">About</h2>
            <p>
              I studied computer science at the University of Debrecen in Hungary. At Deloitte I build AI tools and internal products for teams across EMEA. Outside work I build my own products, mostly around training and fitness.
            </p>
            <div className="lists">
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
        <h2 className="h2">Let’s talk</h2>
        <a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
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
