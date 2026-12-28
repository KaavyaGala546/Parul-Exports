import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import './Home.css';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  { year: 'Legacy', title: 'Deep Sourcing Roots', desc: 'Over years, we have built a rich legacy of sourcing high-quality spices directly from local farmers in India.' },
  { year: 'Quality', title: 'Unwavering Standards', desc: 'Our dedication to excellence ensures every grain meets the highest international quality markers.' },
  { year: 'Eco', title: 'Sustainable Future', desc: 'Eco-friendly practices are at the heart of our operations, preserving the Earth for future generations.' },
  { year: 'Custom', title: 'Personalized Solutions', desc: 'We understand unique needs, providing personalized packing services tailored to individual requirements.' },
];

const values = ['Authentic', 'Sustainable', 'Premium', 'Trusted', 'Global', 'Artisan', 'Ethical', 'Heritage'];

const expertise = [
  {
    title: 'Expertise in Sourcing of Spices',
    img: '/images/products/premium-spices.jpg',
    alt: 'Market display of whole and ground Indian spices',
    text: "Parul Exports' strategic sourcing team plays an integral role in delivering unprecedented value to our customers. Our sourcing capabilities of versatile IPM chillies & Non-IPM chillies alike; procuring directly from farmers, farm-gates, regional dealers, agri-markets etc., we are able to deliver best value measured in service, price & quality.",
  },
  {
    title: 'Contract Manufacturing',
    img: '/images/bst/manufacturing.png',
    alt: 'Manufacturing facility',
    text: 'We offer extensive range of chilli products. Our large-scale production capacities, highly qualified production and quality control staff, state-of-the-art manufacturing facility combines to give a perfect blend. We can effortlessly deliver guaranteed IPM Chillies in Ground, Crushed & Whole forms with desired specifications.',
  },
  {
    title: 'IPM Contract Farming',
    img: '/images/farm.png',
    alt: 'Farmers harvesting chillies in terraced fields at sunrise',
    text: 'With growing consciousness for sustainable food production, the need for holistic farming practices has grown in the last decade or so. With a hold of about 2,100 farmers and annual yield capacity of about 20,000 Tons, we can effortlessly provide food-safe, traceable, sustainable and reliable IPM Contract Farming Services to our clients.',
  },
];

// Hand-torn paper edge (deterministic so it never shifts between renders)
const tornPath = (() => {
  let seed = 5;
  const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  let d = 'M0 60 L0 24';
  for (let x = 0; x <= 1440; x += 6 + rand() * 10) {
    d += ` L${x.toFixed(1)} ${(14 + rand() * 16 + Math.sin(x / 90) * 4).toFixed(1)}`;
  }
  return d + ' L1440 22 L1440 60 Z';
})();

// Line-art chilli, same thin-outline style as the home page ornament
const Ornament = () => (
  <svg className="pe-about__ornament ab-ornament" viewBox="3 24 74 36" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 33 C34 29.5, 52 30.5, 63 37.5 C69.5 41.5, 73 48, 74 57 C68 50.5, 60 47.5, 49 46.5 C37 45.5, 27 44.5, 22 42.5 C18.5 41, 18.5 34.5, 22 33 Z" />
      <path d="M27 37.5 C38 36, 51 37.5, 61 43" />
      <path d="M22 33 C19.5 30.5, 14.5 31, 13 35 L11.5 37.5 L13 40 C14.5 44, 19.5 44.5, 22 42.5" />
      <path d="M13 37.5 C9 36.5, 6 33, 6 27" />
      <path d="M17.5 32 C18.5 35, 18.5 40, 17.5 43.5" />
    </g>
  </svg>
);

export default function About() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.ab-hero__bg', { scale: 1.06, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.8, ease: 'power2.out' });
      gsap.fromTo('.ab-hero__content > *', { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, delay: 0.25, ease: 'power3.out' });

      gsap.utils.toArray('.ab-reveal').forEach((el) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: 'top 82%' },
          opacity: 0, y: 40, duration: 0.9, ease: 'power3.out',
        });
      });
      gsap.from('.ab-pillar', {
        scrollTrigger: { trigger: '.ab-pillars__grid', start: 'top 80%' },
        opacity: 0, y: 40, stagger: 0.1, duration: 0.8, ease: 'power3.out',
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="pe-home ab-page" ref={pageRef}>
      {/* ══ HERO ══════════════════════════════════════════════ */}
      <section className="ab-hero">
        <img
          className="ab-hero__bg"
          src="/images/about-spices-hero.jpg"
          alt="Dried red chillies, turmeric, cardamom, cloves, star anise, cinnamon and bay leaves on a stone grinder"
        />
        <div className="ab-hero__shade" aria-hidden="true" />

        <div className="ab-hero__content">
          <p className="ab-hero__eyebrow">Parul Exports</p>
          <h1 className="ab-hero__title">A Legacy of<br />Excellence</h1>
          <span className="ab-hero__ornament" aria-hidden="true"><i /><b /><i /></span>
          <p className="ab-hero__sub">Sourced from the Earth</p>
          <p className="ab-hero__lead">
            A leading exporter of premium spices and food stuffs from India, trusted by businesses worldwide.
          </p>
        </div>

        <svg className="pe-hero__torn" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
          <path d={tornPath} className="pe-hero__torn-shadow" transform="translate(0 -3)" />
          <path d={tornPath} className="pe-hero__torn-paper" />
        </svg>
      </section>

      {/* ══ STORY (cream paper) ═══════════════════════════════ */}
      <section className="pe-about">
        <Ornament />
        <div className="pe-about__inner">
          <div className="pe-about__text ab-reveal">
            <h2 className="pe-about__title">Quality that spans across continents.</h2>
            <p className="pe-about__lead">
              A leading exporter of premium spices and food stuffs from India. With a rich legacy of sourcing high-quality spices from local farmers and a commitment to excellence in every aspect of our operations, we have established ourselves as a trusted partner for businesses worldwide.
            </p>
            <p className="pe-about__body">
              Our extensive portfolio boasts an array of aromatic spices, carefully curated to meet the diverse needs of the global market. From the warmth of turmeric and red chili to the subtlety of coriander and cumin, our spices are renowned for their distinctive flavors, textures, and aromas.
            </p>
            <p className="pe-about__body">
              Whether you're a food manufacturer, wholesaler, or retailer, we invite you to explore the world of flavors with us. Join us on a journey to discover the essence of India's rich spice heritage and experience the difference that PARUL EXPORTS can bring to your business.
            </p>
          </div>

          <div className="pe-about__media ab-reveal">
            <img src="/images/coriander-cumin.png" alt="Bowls of coriander and cumin seeds on dark wood" />
            <div className="ab-seal" role="img" aria-label="30 years in exports">
              <span className="ab-seal__num">30</span>
              <span className="ab-seal__txt">Years in<br />Exports</span>
            </div>
          </div>
        </div>
      </section>

      {/* ══ VALUES SCROLLER ═══════════════════════════════════ */}
      <section className="product-scroller" aria-label="Our values">
        <div className="scroller-fade-layer" />
        <div className="scroller-track" style={{ animationDuration: '50s' }}>
          {[...values, ...values, ...values, ...values].map((item, i) => (
            <span className="scroller-item" key={i}>
              <span className="scroller-text">{item}</span>
              <span className="scroller-separator">✦</span>
            </span>
          ))}
        </div>
      </section>

      {/* ══ PILLARS ═══════════════════════════════════════════ */}
      <section className="ab-pillars">
        <div className="ab-wrap">
          <div className="ab-head ab-reveal">
            <p className="ab-eyebrow">Our Pillars</p>
            <h2 className="ab-title">The Core of Parul Exports</h2>
          </div>

          <div className="ab-pillars__grid">
            {pillars.map((p, i) => (
              <article className="ab-pillar" key={p.year}>
                <span className="ab-pillar__num">{String(i + 1).padStart(2, '0')}</span>
                <p className="ab-pillar__tag">{p.year}</p>
                <h3 className="ab-pillar__title">{p.title}</h3>
                <p className="ab-pillar__desc">{p.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══ EXPERTISE ═════════════════════════════════════════ */}
      <section className="ab-expertise">
        <div className="ab-wrap">
          <div className="ab-head ab-reveal">
            <p className="ab-eyebrow">What We Do</p>
            <h2 className="ab-title">Our Expertise</h2>
          </div>

          {expertise.map((e, i) => (
            <div className={`ab-row ab-reveal${i % 2 ? ' ab-row--flip' : ''}`} key={e.title}>
              <div className="ab-row__media">
                <img src={e.img} alt={e.alt} loading="lazy" />
              </div>
              <div className="ab-row__text">
                <span className="ab-row__num"><em>{String(i + 1).padStart(2, '0')}</em> Expertise</span>
                <h3 className="ab-row__title">{e.title}</h3>
                <p className="ab-row__body">{e.text}</p>
              </div>
            </div>
          ))}

          <div className="ab-cta ab-reveal">
            <Link to="/products" className="ab-link">Explore our products <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
