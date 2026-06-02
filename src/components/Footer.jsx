import './Footer.css'
import { profile } from '../data/portfolio.js'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__left">
          <span className="footer__logo">{`<${profile.monogram}/>`}</span>
          <span className="footer__name">{profile.name}</span>
        </div>
        <p className="footer__tag">
          <span className="footer__comment">//</span> {profile.tagline} · crafted with
          code &amp; caffeine ☕
        </p>
        <p className="footer__copy">
          © {year} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
