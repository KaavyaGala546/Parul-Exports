import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const EMAIL = 'info@parulexports.com';
const PHONES = [
  { label: '+91 98204 37298', href: 'tel:+919820437298' },
  { label: '+91 98197 55856', href: 'tel:+919819755856' },
];
const DIRECTIONS = 'https://www.google.com/maps/dir/?api=1&destination=' +
  encodeURIComponent('Karmastambh Industrial Estate, LBS Road, Vikhroli West, Mumbai 400083, India');

// Hand-torn top edge, same style as the home hero (deterministic)
const tornPath = (() => {
  let seed = 11;
  const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  let d = 'M0 40 L0 26';
  for (let x = 0; x <= 1440; x += 6 + rand() * 10) {
    d += ` L${x.toFixed(1)} ${(12 + rand() * 14 + Math.sin(x / 80) * 4).toFixed(1)}`;
  }
  return d + ' L1440 24 L1440 40 Z';
})();

const I = {
  phone: <path d="M5 3h3.5l1.8 4.6-2.4 1.5a12 12 0 0 0 6 6l1.5-2.4L20 14.5V18a2 2 0 0 1-2.2 2A16 16 0 0 1 3 5.2 2 2 0 0 1 5 3Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></>,
  pin: <><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="10" r="2.6" /></>,
  copy: <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  up: <path d="M12 19V5M6 11l6-6 6 6" />,
};
const Svg = ({ children }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="f-ico">{children}</svg>
);

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer className="site-footer">
      <svg className="footer-torn" viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true">
        <path d={tornPath} />
      </svg>

      <div className="footer-container">
        {/* ── CTA strip ─────────────────────────────────── */}
        <div className="footer-cta-strip">
          <div>
            <p className="footer-cta-strip__eyebrow">Partner with a Star Export House</p>
            <h2 className="footer-cta-strip__title">Let’s ship quality to your market.</h2>
          </div>
          <div className="footer-cta-strip__actions">
            <Link to="/contact" className="f-btn f-btn--solid">
              Get a Quote <Svg>{I.arrow}</Svg>
            </Link>
            <a href={PHONES[0].href} className="f-btn f-btn--ghost">
              <Svg>{I.phone}</Svg> Call Us
            </a>
          </div>
        </div>

        {/* ── Columns ───────────────────────────────────── */}
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-lockup" aria-label="Parul Exports home">
              <img src="/images/logo.png" alt="" className="footer-lockup__logo" />
              <span className="footer-lockup__text">
                <span className="footer-lockup__name">Parul Exports</span>
                <span className="footer-lockup__tag">Exporter of Spices &amp; Food Stuff</span>
              </span>
            </Link>

            <p className="footer-tagline">
              A Govt. Recognized One Star Export House. Sourcing high-quality spices directly from local farmers to businesses worldwide.
            </p>

            <div className="footer-brand__row">
              <div className="footer-seal">
                <img src="/images/star-export-badge.png" alt="Star Export House – Recognised by Govt. of India" />
                <span>Star Export House<em>Recognised by Govt. of India</em></span>
              </div>

              <div className="footer-social" aria-label="Social media">
                <a href="#" target="_blank" rel="noreferrer" aria-label="Instagram" className="footer-social__ig">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.9" />
                    <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.9" />
                    <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
                  </svg>
                </a>
                <a href="#" target="_blank" rel="noreferrer" aria-label="Facebook" className="footer-social__fb">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M13.6 21.5v-8.2h2.8l.4-3.3h-3.2V7.9c0-.9.3-1.6 1.6-1.6h1.7V3.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.4v3.3h2.8v8.2h3.4Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <nav className="footer-col" aria-label="Footer">
            <h3 className="footer-heading">Navigate</h3>
            <ul className="footer-nav">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/products">Our Spices</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </nav>

          <div className="footer-col">
            <h3 className="footer-heading">Reach Us</h3>

            <div className="f-item">
              <span className="f-item__icon"><Svg>{I.phone}</Svg></span>
              <div>
                <span className="f-item__label">Phone</span>
                {PHONES.map((p) => (
                  <a key={p.href} href={p.href} className="f-item__value">{p.label}</a>
                ))}
              </div>
            </div>

            <div className="f-item">
              <span className="f-item__icon"><Svg>{I.mail}</Svg></span>
              <div>
                <span className="f-item__label">Email</span>
                <span className="f-item__inline">
                  <a href={`mailto:${EMAIL}`} className="f-item__value">{EMAIL}</a>
                  <button type="button" className={`f-copy${copied ? ' is-done' : ''}`} onClick={copyEmail}
                    aria-label={copied ? 'Email copied' : 'Copy email address'}>
                    <Svg>{copied ? I.check : I.copy}</Svg>
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </span>
              </div>
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Head Office</h3>
            <div className="f-item">
              <span className="f-item__icon"><Svg>{I.pin}</Svg></span>
              <div>
                <address className="f-item__address">
                  Gd5 Karmastambh Industrial Estate, LBS Road, Vikhroli West,{' '}
                  <span className="nowrap">Mumbai 400083, India</span>
                </address>
                <a href={DIRECTIONS} target="_blank" rel="noreferrer" className="f-link">
                  Get Directions <Svg>{I.arrow}</Svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ────────────────────────────────── */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Parul Exports. All Rights Reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <button type="button" className="f-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              Back to top <Svg>{I.up}</Svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
