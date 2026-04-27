import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const products = [
  { 
    name: 'Indian Turmeric', 
    tag: 'Golden Radiance', 
    img: '/images/turmeric.png', 
    featured: true,
    desc: 'Renowned for its warmth and aromatic presence, our turmeric is sourced from the finest farms.'
  },
  { 
    name: 'Premium Red Chili', 
    tag: 'Fiery & Intense', 
    img: '/images/red-chili.png', 
    desc: 'Hand-picked dried red chilies and ground powders, bursting with distinctive flavor and color.'
  },
  { 
    name: 'Aromatic Coriander', 
    tag: 'Subtle & Fresh', 
    img: '/images/coriander-cumin.png', 
    desc: 'Carefully curated coriander seeds and powder, offering a distinctive subtle aroma.'
  },
  { 
    name: 'Cumin Seeds', 
    tag: 'Earthly Warmth', 
    img: '/images/coriander-cumin.png', 
    featured: true,
    desc: 'Fine selection of cumin seeds, essential for bringing the warmth of India to the global market.'
  },
  { 
    name: 'Premium Spices Mix', 
    tag: 'Handpicked Blend', 
    img: '/images/hero-spices.png', 
    desc: 'An array of aromatic spices curated to meet the diverse needs of the global food industry.'
  },
  { 
    name: 'Custom Packaging', 
    tag: 'Bespoke Services', 
    img: '/images/packaging.png', 
    desc: 'Every buyer has unique requirements. We provide personalized packing services tailored for you.'
  },
];

export default function Products() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.page-hero .eyebrow', { opacity: 0, y: 20, duration: 0.8 }, 0.2)
        .from('.page-hero__title-line', { y: '110%', duration: 1.2, stagger: 0.12 }, 0.4)
        .from('.page-hero .body-lg', { opacity: 0, y: 30, duration: 1 }, 0.9);

      gsap.from('.product-card', {
        scrollTrigger: { trigger: '.product-showcase__grid', start: 'top 80%' },
        opacity: 0, y: 60, stagger: 0.1, duration: 0.8, ease: 'power3.out'
      });

      gsap.from('.cta-section > .container > *', {
        scrollTrigger: { trigger: '.cta-section', start: 'top 70%' },
        opacity: 0, y: 40, stagger: 0.12, duration: 0.8, ease: 'power3.out'
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="page" ref={pageRef}>

      {/* ══ HERO ══════════════════════════════════════════ */}
      <section className="page-hero section section--brown">
        <div className="container">
          <p className="eyebrow" style={{ marginBottom: 32 }}>Our Spice Portfolio</p>
          <h1 className="display">
            <span className="page-hero__title-line">Aromatic</span>
            <span className="page-hero__title-line">& <em>Sourced.</em></span>
          </h1>
          <p className="body-lg" style={{ maxWidth: 520, marginTop: 32, opacity: 0.6 }}>
            Explore the world of flavors with PARUL EXPORTS. Discover the essence of India's rich spice heritage through our carefully curated collection.
          </p>
        </div>
      </section>

      {/* ══ MARQUEE ═══════════════════════════════════════ */}
      <div className="marquee section section--olive">
        <div className="marquee__track">
          {['Turmeric', 'Red Chili', 'Coriander', 'Cumin', 'Black Pepper', 'Cardamom', 'Cinnamon', 'Cloves',
            'Turmeric', 'Red Chili', 'Coriander', 'Cumin', 'Black Pepper', 'Cardamom', 'Cinnamon', 'Cloves'
          ].map((item, i) => (
            <span className="marquee__item" key={i}>{item}</span>
          ))}
        </div>
      </div>

      {/* ══ PRODUCT GRID ═════════════════════════════════ */}
      <section className="product-showcase section section--brown">
        <div className="container">
          <p className="eyebrow" style={{ marginBottom: 12 }}>Indian Spices</p>
          <h2 className="heading-lg">Our <em>Collections</em></h2>
          <div className="product-showcase__grid">
            {products.map((p, i) => (
              <div className={`product-card${p.featured ? ' product-card--featured' : ''}`} key={i}>
                <div className="product-card__bg">
                   <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="product-card__overlay" />
                <div className="product-card__arrow">↗</div>
                <div className="product-card__content">
                  <div className="product-card__tag">{p.tag}</div>
                  <div className="product-card__name">{p.name}</div>
                  <div style={{ fontSize: '0.8rem', opacity: 0.7, marginTop: 10, maxWidth: '300px' }}>{p.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══════════════════════════════════════════ */}
      <section className="cta-section section section--olive">
        <div className="container">
          <p className="eyebrow" style={{ marginBottom: 24 }}>Partner With Us</p>
          <h2 className="heading-xl cta-section__title">
            Build your<br /><em>legacy with us.</em>
          </h2>
          <p className="body-text cta-section__desc">
            Whether you're a food manufacturer, wholesaler, or retailer, we invite you to experience the difference that PARUL EXPORTS can bring to your business.
          </p>
          <Link to="/contact" className="btn">
            <span>Get Started</span>
            <span className="btn-arrow">→</span>
          </Link>
        </div>
      </section>

      {/* ══ FOOTER ═══════════════════════════════════════ */}
      <footer className="footer section section--brown">
        <div className="container">
          <div className="footer__inner">
            <span className="footer__brand"><em>Parul</em> Exports</span>
            <span className="footer__copy">© 2026 All rights reserved</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
