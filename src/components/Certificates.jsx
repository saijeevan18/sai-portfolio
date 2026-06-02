import { useEffect, useState } from 'react'
import './Certificates.css'
import { certificates } from '../data/portfolio.js'

export default function Certificates() {
  const [openImg, setOpenImg] = useState(null)

  // Close the lightbox with the Escape key
  useEffect(() => {
    if (!openImg) return
    const onKey = (e) => e.key === 'Escape' && setOpenImg(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openImg])

  return (
    <section className="section" id="certificates">
      <div className="container">
        <p className="section-tag">
          <span className="num">04</span>
          <span className="sep">/</span>certificates
        </p>
        <h2 className="section-title">Certifications</h2>

        <div className="certs__grid">
          {certificates.map((c, idx) => (
            <article key={idx} className="card cert">
              {c.image ? (
                <button
                  type="button"
                  className="cert__img-btn"
                  onClick={() => setOpenImg(c)}
                  aria-label={`Open ${c.title} certificate`}
                >
                  <img
                    src={c.image}
                    alt={c.title}
                    className="cert__img"
                    loading="lazy"
                  />
                  <span className="cert__zoom" aria-hidden="true">
                    🔍
                  </span>
                </button>
              ) : (
                <div className="cert__icon">🏅</div>
              )}

              <h3 className="cert__title">{c.title}</h3>
              <p className="cert__issuer">{c.issuer}</p>
              <span className="cert__year">{c.year}</span>
            </article>
          ))}
        </div>
      </div>

      {openImg && (
        <div
          className="cert__lightbox"
          onClick={() => setOpenImg(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="cert__lightbox-close"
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
            className="cert__lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="cert__lightbox-cap">{openImg.title}</p>
        </div>
      )}
    </section>
  )
}
