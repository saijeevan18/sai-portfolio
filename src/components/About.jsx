import './About.css'
import { profile } from '../data/portfolio.js'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <p className="section-tag">
          <span className="num">01</span>
          <span className="sep">/</span>about
        </p>
        <h2 className="section-title">About Me</h2>

        <div className="about__grid">
          <div className="about__text">
            <p className="about__bio">{profile.bio}</p>

            <div className="about__interests">
              {profile.interests.map((i) => (
                <span key={i} className="pill">
                  {i}
                </span>
              ))}
            </div>
          </div>

          <div className="about__code">
            <div className="about__code-bar">
              <span className="about__dot about__dot--r" />
              <span className="about__dot about__dot--y" />
              <span className="about__dot about__dot--g" />
              <span className="about__code-name">developer.py</span>
            </div>
            <pre className="about__pre">
              <code>
                <span className="kw">class</span>{' '}
                <span className="cls">Developer</span>:
                {'\n  '}
                <span className="kw">def</span>{' '}
                <span className="fn">__init__</span>(self):
                {'\n    '}
                self.name ={' '}
                <span className="str">"{profile.name}"</span>
                {'\n    '}
                self.role ={' '}
                <span className="str">"Data Analyst"</span>
                {'\n    '}
                self.languages = [<span className="str">"Python"</span>,{' '}
                <span className="str">"SQL"</span>]
                {'\n    '}
                self.tools = [<span className="str">"Power BI"</span>,{' '}
                <span className="str">"Tableau"</span>,{' '}
                <span className="str">"MySQL"</span>,{' '}
                <span className="str">"Excel"</span>]
                {'\n    '}
                self.learning ={' '}
                <span className="str">"Deep Learning"</span>
                {'\n\n  '}
                <span className="kw">def</span>{' '}
                <span className="fn">say_hi</span>(self):
                {'\n    '}
                <span className="kw">return</span>{' '}
                <span className="str">
                  "Let's build something cool 🚀"
                </span>
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  )
}
