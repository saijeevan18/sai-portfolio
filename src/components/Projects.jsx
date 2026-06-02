import { useEffect, useState } from 'react'
import './Projects.css'
import { projects } from '../data/portfolio.js'

export default function Projects() {
  const [openImg, setOpenImg] = useState(null)

  // Close the lightbox with Escape
  useEffect(() => {
    if (!openImg) return
    const onKey = (e) => e.key === 'Escape' && setOpenImg(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openImg])

  return (
    <section className="section" id="projects">
      <div className="container">
        <p className="section-tag">
          <span className="num">03</span>
          <span className="sep">/</span>projects
        </p>
        <h2 className="section-title">Things I've Built</h2>

        <div className="projects__grid">
          {projects.map((p, idx) => (
            <article key={p.title} className="card project">
              {p.image ? (
                <button
                  type="button"
                  className="project__img-btn"
                  onClick={() => setOpenImg(p)}
                  aria-label={`Open ${p.title} screenshot`}
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    className="project__img"
                    loading="lazy"
                    onError={(e) => {
                      // Hide the broken image + button gracefully if the file
                      // hasn't been uploaded yet.
                      e.currentTarget.style.display = 'none'
                      e.currentTarget.parentElement.style.display = 'none'
                    }}
                  />
                  <span className="project__zoom" aria-hidden="true">
                    🔍
                  </span>
                </button>
              ) : null}

              <div className="project__head">
                <span className="project__id">
                  project_{String(idx + 1).padStart(2, '0')}
                </span>
                <div className="project__links">
                  {p.link ? (
                    <a href={p.link} target="_blank" rel="noreferrer" aria-label="Open project">
                      ↗
                    </a>
                  ) : (
                    <span className="project__placeholder">↗</span>
                  )}
                </div>
              </div>

              <h3 className="project__title">{p.title}</h3>
              <p className="project__desc">{p.description}</p>

              <div className="project__tags">
                {p.tags.map((t) => (
                  <span key={t} className="pill">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      {openImg && (
        <div
          className="project__lightbox"
          onClick={() => setOpenImg(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="project__lightbox-close"
            onClick={(e) => {
              e.stopPropagation()
              setOpenImg(null)
            }}
            aria-label="Close"
          >
            ✕
          </button>
          <img
            src={openImg.image}
            alt={openImg.title}
            className="project__lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="project__lightbox-cap">{openImg.title}</p>
        </div>
      )}
    </section>
  )
}
