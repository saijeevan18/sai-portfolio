import './Contact.css'
import { profile } from '../data/portfolio.js'

// Derive a human-friendly handle from the raw URL/mailto/tel value.
// Examples:
//   https://github.com/saijeevan18             -> "@saijeevan18"
//   https://www.linkedin.com/in/sai-jeevanand/  -> "in/sai-jeevanand"
//   saijeevan8822@gmail.com                     -> "saijeevan8822@gmail.com"
//   tel:+916374625148                           -> "+91 63746 25148"
function deriveHandle(raw, kind) {
  if (!raw) return '—'
  if (kind === 'email') return raw.replace(/^mailto:/i, '')
  if (kind === 'phone') {
    const digits = raw.replace(/[^0-9+]/g, '')
    // Format +91 63746 25148 (group last 5 digits for readability)
    if (digits.startsWith('+91') && digits.length >= 12) {
      return `${digits.slice(0, 3)} ${digits.slice(3, 8)} ${digits.slice(8)}`
    }
    return digits
  }
  // github / linkedin — pull out the trailing handle
  try {
    const url = new URL(raw)
    const parts = url.pathname.split('/').filter(Boolean)
    if (parts.length === 0) return url.host
    if (url.host.includes('github')) return `@${parts[parts.length - 1]}`
    if (url.host.includes('linkedin')) return parts.join('/')
    return parts[parts.length - 1]
  } catch {
    return raw
  }
}

const items = [
  {
    label: 'GitHub',
    raw: profile.socials.github,
    kind: 'github',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <path d="M12 .5C5.6.5.5 5.6.5 12c0 5.1 3.3 9.4 7.8 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2.9-.3 1.9-.4 2.9-.4s2 .1 2.9.4c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.5-1.5 7.8-5.8 7.8-10.9C23.5 5.6 18.4.5 12 .5z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    raw: profile.socials.linkedin,
    kind: 'linkedin',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5V9h3zM6.5 7.7A1.7 1.7 0 118.2 6a1.7 1.7 0 01-1.7 1.7zM19 19h-3v-5.3c0-1.3-.5-2-1.6-2-1.2 0-1.9.8-1.9 2V19h-3V9h3v1.3a3 3 0 012.7-1.5c2 0 3.3 1.2 3.3 3.7z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    raw: profile.socials.email,
    kind: 'email',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
  {
    label: 'Phone',
    raw: profile.socials.phone,
    kind: 'phone',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
        <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .3 1.9.6 2.8a2 2 0 01-.5 2.1L7.9 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.5c.9.3 1.8.5 2.8.6a2 2 0 011.7 2z" />
      </svg>
    ),
  },
].map((it) => ({ ...it, handle: deriveHandle(it.raw, it.kind) }))

// For mailto / tel we want clicking the card to actually open the right app,
// for github/linkedin we open in a new tab.
function linkPropsFor(kind, href) {
  if (kind === 'email' || kind === 'phone') {
    return { href }
  }
  return { href, target: '_blank', rel: 'noreferrer' }
}

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <p className="section-tag">
          <span className="num">06</span>
          <span className="sep">/</span>contact
        </p>
        <h2 className="section-title">Let's Connect</h2>
        <p className="contact__intro">
          I'm currently open to opportunities, collaborations, and interesting
          conversations. Reach out through any of the channels below.
        </p>

        <div className="contact__grid">
          {items.map((it) => (
            <a
              key={it.label}
              {...linkPropsFor(it.kind, it.raw)}
              className="card contact__card"
            >
              <div className="contact__icon">{it.icon}</div>
              <div>
                <div className="contact__label">{it.label}</div>
                <div className="contact__handle">{it.handle}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
