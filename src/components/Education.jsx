import './Education.css'
import { education } from '../data/portfolio.js'

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <p className="section-tag">
          <span className="num">05</span>
          <span className="sep">/</span>education
        </p>
        <h2 className="section-title">Education</h2>

        <div className="edu__timeline">
          {education.map((e, idx) => (
            <div key={idx} className="edu__item">
              <div className="edu__marker">
                <span className="edu__dot" />
                {idx !== education.length - 1 && <span className="edu__line" />}
              </div>
              <div className="edu__body card">
                <span className="edu__date">{e.date}</span>
                <h3 className="edu__institution">{e.institution}</h3>
                <p className="edu__degree">{e.degree}</p>
                <span className="edu__metric">{e.metric}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
