import './Skills.css'
import { skills } from '../data/portfolio.js'

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <p className="section-tag">
          <span className="num">02</span>
          <span className="sep">/</span>skills
        </p>
        <h2 className="section-title">Tech I Work With</h2>

        <div className="skills__grid">
          {skills.map((s) => (
            <div key={s.name} className="card skill">
              {s.logo ? (
                <img src={s.logo} alt={s.name} className="skill__logo-img" />
              ) : (
                <span className="skill__emoji">{s.emoji}</span>
              )}
              <span className="skill__name">{s.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
