import { useEffect } from 'react';
import { gsap } from 'gsap';
import { Link } from 'react-router-dom';
import './Home.css';

const exportedItems = [
  'Premium Spices', 'Turmeric', 'Red Chili', 'Coriander', 'Cumin', 'Food Stuffs', 'Aromatic Spices',
  'Handicrafts', 'Pooja Articles', 'Decorative Articles', 'Household Utensils', 'Clay Articles'
];

// Rough, hand-torn paper edge (deterministic so it never shifts between renders)
const tornPath = (() => {
  let seed = 7;
  const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  let d = 'M0 60 L0 24';
  for (let x = 0; x <= 1440; x += 6 + rand() * 10) {
    d += ` L${x.toFixed(1)} ${(14 + rand() * 16 + Math.sin(x / 90) * 4).toFixed(1)}`;
  }
  return d + ' L1440 22 L1440 60 Z';
})();

export default function Home() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.pe-hero__bg', { scale: 1.08, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.6, ease: 'power2.out' });
      gsap.fromTo('.pe-hero__content > *', { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, delay: 0.25, ease: 'power3.out' });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="pe-home">
      {/* ══ HERO ══════════════════════════════════════════════ */}
      <section className="pe-hero">
        <img
          className="pe-hero__bg"
          src="/images/spice-sacks-hero.jpg"
          alt="Sacks of chillies, cardamom, coriander, lentils, cloves, pepper and cinnamon"
        />
        <div className="pe-hero__shade" />

        <div className="pe-hero__content">
          <h1 className="pe-lockup">
            <img className="pe-lockup__logo" src="/images/logo.png" alt="" />
            <span className="pe-lockup__text">
              <span className="pe-lockup__name">Parul Exports</span>
              <span className="pe-lockup__tag">Exporter of Spices &amp; Food Stuff</span>
            </span>
          </h1>

          <div className="pe-seal">
            <span className="pe-seal__line" aria-hidden="true" />
            <span className="pe-seal__badge">
              <img src="/images/star-export-badge.png" alt="Star Export House – Recognised by Govt. of India" />
            </span>
            <span className="pe-seal__line" aria-hidden="true" />
          </div>
        </div>

        <svg className="pe-hero__torn" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
          <path d={tornPath} className="pe-hero__torn-shadow" transform="translate(0 -3)" />
          <path d={tornPath} className="pe-hero__torn-paper" />
        </svg>
      </section>

      {/* ══ ABOUT (cream paper) ═══════════════════════════════ */}
      <section className="pe-about">
        <svg className="pe-about__ornament" viewBox="0 0 80 80" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1.4">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
              <path key={r} d="M40 40 C34 30, 36 16, 40 6 C44 16, 46 30, 40 40 Z" transform={`rotate(${r} 40 40)`} />
            ))}
            <circle cx="40" cy="40" r="5" />
          </g>
        </svg>

        <div className="pe-about__inner">
          <div className="pe-about__text">
            <h2 className="pe-about__title">A Legacy of Global Trade</h2>
            <p className="pe-about__lead">
              At Parul Exports, we pride ourselves on our unwavering dedication to quality, sustainability, and customer satisfaction.
              Our eco-friendly practices ensure that every shipment meets the highest international standards.
            </p>
            <p className="pe-about__body">
              We source high-quality spices directly from local farmers in India, and offer personalised packing tailored to
              each buyer's requirements.
            </p>
            <Link to="/about" className="pe-about__link">Read our story →</Link>
          </div>

          <div className="pe-about__media">
            <img src="/images/hero-spices.png" alt="Bowls of cumin, coriander, turmeric, chilli, pepper, cardamom and cinnamon" />
            <span className="pe-about__dot" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* ══ EXPORT SCROLLER ═══════════════════════════════════ */}
      <section className="product-scroller" aria-label="What we export">
        <div className="scroller-fade-layer" />
        <div className="scroller-track">
          {[...exportedItems, ...exportedItems, ...exportedItems, ...exportedItems].map((item, i) => (
            <span className="scroller-item" key={i}>
              <span className="scroller-text">{item}</span>
              <span className="scroller-separator">✦</span>
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
