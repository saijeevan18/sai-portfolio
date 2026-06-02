import { useEffect, useState } from 'react'
import './Hero.css'
import { profile } from '../data/portfolio.js'

const roles = [
  'Data Analyst',
  'Python Developer',
  'SQL Specialist',
  'Power BI Engineer',
  'AI Enthusiast',
]

export default function Hero() {
  const [i, setI] = useState(0)
  const [typed, setTyped] = useState('')

  useEffect(() => {
    const word = roles[i]
    let pos = 0
    let deleting = false

    const tick = () => {
      if (!deleting) {
        pos++
        setTyped(word.slice(0, pos))
        if (pos === word.length) {
          deleting = true
          setTimeout(tick, 1500)
          return
        }
      } else {
        pos--
        setTyped(word.slice(0, pos))
        if (pos === 0) {
          deleting = false
          setI((prev) => (prev + 1) % roles.length)
          return
        }
      }
      setTimeout(tick, deleting ? 50 : 110)
    }
    const t = setTimeout(tick, 300)
    return () => clearTimeout(t)
  }, [i])

  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <div className="hero__status">
          <span className="hero__status-dot" />
          <span>{profile.status}</span>
        </div>

        <p className="hero__greet">
          <span className="hero__prompt">$</span>{' '}
          <span className="hero__cmd">whoami</span>
        </p>

        <h1 className="hero__name">
          Hi, I'm <span className="hero__name-accent">{profile.name}</span>
        </h1>

        <div className="hero__role">
          <span className="hero__role-prefix">role:</span>
          <span className="hero__role-text">
            {typed}
            <span className="hero__caret">▍</span>
          </span>
        </div>

        <h2 className="hero__tagline">
          <span className="hero__tag-bracket">{'// '}</span>
          {profile.tagline}
        </h2>

        <p className="hero__tags">
          {profile.role.split('|').map((t) => (
            <span key={t.trim()} className="hero__tag">
              {t.trim()}
            </span>
          ))}
        </p>

        <div className="hero__cta">
          <a href="#projects" className="btn btn-primary">
            <span>{'>'}</span> View Projects
          </a>
          <a href="#contact" className="btn btn-outline">
            <span>{'>'}</span> Get in Touch
          </a>
        </div>
      </div>

      <div className="hero__scroll">
        <span>scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  )
}
