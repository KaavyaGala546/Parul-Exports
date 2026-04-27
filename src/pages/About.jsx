import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const timeline = [
  { year: 'Legacy', title: 'Deep Sourcing Roots', desc: 'Over years, we have built a rich legacy of sourcing high-quality spices directly from local farmers in India.' },
  { year: 'Quality', title: 'Unwavering Standards', desc: 'Our dedication to excellence ensures every grain meets the highest international quality markers.' },
  { year: 'Eco', title: 'Sustainable Future', desc: 'Eco-friendly practices are at the heart of our operations, preserving the Earth for future generations.' },
  { year: 'Custom', title: 'Personalized Solutions', desc: 'We understand unique needs, providing personalized packing services tailored to individual requirements.' },
];

export default function About() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.page-hero .eyebrow', { opacity: 0, y: 20, duration: 0.8 }, 0.2)
        .from('.page-hero__title-line', { y: '110%', duration: 1.2, stagger: 0.12 }, 0.4);

      // Story
      gsap.from('.about-story-img', {
        scrollTrigger: { trigger: '.about-story', start: 'top 65%' },
        opacity: 0, x: 80, duration: 1.2, ease: 'power3.out'
      });
      gsap.from('.about-story-text > *', {
        scrollTrigger: { trigger: '.about-story', start: 'top 65%' },
        opacity: 0, y: 40, stagger: 0.1, duration: 0.8, ease: 'power3.out'
      });

      // Timeline
      gsap.from('.timeline__item', {
        scrollTrigger: { trigger: '.timeline', start: 'top 75%' },
        opacity: 0, y: 40, stagger: 0.1, duration: 0.7, ease: 'power3.out'
      });

      // Features
      gsap.from('.feature-card', {
        scrollTrigger: { trigger: '.features__grid', start: 'top 80%' },
        opacity: 0, y: 60, stagger: 0.15, duration: 0.8, ease: 'power3.out'
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="page" ref={pageRef} style={{ paddingTop: 0 }}>

      {/* ══ HERO ══════════════════════════════════════════ */}
      <section className="page-hero" style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '100px' }}>
        
        {/* Full Bleed Background Image */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <img 
            src="/images/about-hero-farm.png" 
            alt="Lush Green Spice Farm Aerial" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} 
          />
          {/* Subtle Dark Overlay for Text Legibility */}
          <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0, 0, 0, 0.25)' }} />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
          <p className="eyebrow" style={{ color: '#F5F0EB', marginBottom: 32 }}>About Parul Exports</p>
          <h1 className="display" style={{ color: '#FBF8F1' }}>
            <span className="page-hero__title-line" style={{ display: 'block' }}>A Legacy of</span>
            <span className="page-hero__title-line" style={{ display: 'block' }}><em>Excellence,</em></span>
            <span className="page-hero__title-line" style={{ display: 'block' }}>Sourced from</span>
            <span className="page-hero__title-line" style={{ display: 'block' }}>the <em>Earth.</em></span>
          </h1>
        </div>
      </section>

      {/* ══ MARQUEE ═══════════════════════════════════════ */}
      <section className="product-scroller section--bark" style={{ borderTop: '1px solid rgba(245, 240, 235, 0.1)', borderBottom: '1px solid rgba(245, 240, 235, 0.1)', overflow: 'hidden', padding: '12px 0' }}>
        <div className="scroller-fade-layer" style={{ 
          background: 'linear-gradient(to right, #624630 0%, transparent 15%, transparent 85%, #624630 100%)' 
        }} />
        <div className="scroller-track" style={{ animationDuration: '40s' }}>
          {['Authentic', 'Sustainable', 'Premium', 'Trusted', 'Global', 'Artisan', 'Ethical', 'Heritage',
            'Authentic', 'Sustainable', 'Premium', 'Trusted', 'Global', 'Artisan', 'Ethical', 'Heritage',
            'Authentic', 'Sustainable', 'Premium', 'Trusted', 'Global', 'Artisan', 'Ethical', 'Heritage',
            'Authentic', 'Sustainable', 'Premium', 'Trusted', 'Global', 'Artisan', 'Ethical', 'Heritage'
          ].map((item, i) => (
            <span className="scroller-item" key={i}>
              <span className="scroller-text" style={{ fontStyle: 'italic', fontWeight: 300 }}>{item}</span>
              <span className="scroller-separator">✦</span>
            </span>
          ))}
        </div>
      </section>

      {/* ══ STORY ════════════════════════════════════════ */}
      <section className="about-story-section section--cream">
        <div className="container about-story-grid">
          <div className="about-story-text">
            <p className="eyebrow" style={{ marginBottom: 20 }}>Our Philosophy</p>
            <h2 className="heading-xl" style={{ marginBottom: 24 }}>
              Quality that<br />spans across<br /><em>continents.</em>
            </h2>
            <div className="line line--short" style={{ marginBottom: 28 }} />
            <p className="body-text" style={{ marginBottom: 20 }}>
              A leading exporter of premium spices and food stuffs from India. With a rich legacy of sourcing high-quality spices from local farmers and a commitment to excellence in every aspect of our operations, we have established ourselves as a trusted partner for businesses worldwide.
            </p>
            <p className="body-text" style={{ marginBottom: 20 }}>
              Our extensive portfolio boasts an array of aromatic spices, carefully curated to meet the diverse needs of the global market. From the warmth of turmeric and red chili to the subtlety of coriander and cumin, our spices are renowned for their distinctive flavors, textures, and aromas.
            </p>
            <p className="body-text">
              Whether you're a food manufacturer, wholesaler, or retailer, we invite you to explore the world of flavors with us. Join us on a journey to discover the essence of India's rich spice heritage and experience the difference that PARUL EXPORTS can bring to your business.
            </p>
          </div>
          <div className="about-story-img">
            <div className="img-block img-block--arch" style={{ width: '100%', height: '100%' }}>
              <div className="img-block__inner">
                <img src="/images/packaging.png" alt="Spice Packaging" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ TIMELINE ═════════════════════════════════════ */}
      <section className="timeline section section--cream" style={{ padding: '70px 0' }}>
        <div className="container">
          <p className="eyebrow" style={{ marginBottom: 20 }}>Our Pillars</p>
          <h2 className="heading-xl" style={{ marginBottom: 48 }}>The <em>Core</em> of Parul Exports</h2>
          {timeline.map((item, i) => (
            <div className="timeline__item" key={i}>
              <div className="timeline__year">{item.year}</div>
              <div className="timeline__line" />
              <div className="timeline__content">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ EXPERTISE SECTIONS ═══════════════════════════════ */}
      <section className="expertise-showcase section section--cream" style={{ paddingTop: 0 }}>
        <div className="container">
          
          {/* Row 1: Sourcing */}
          <div className="split" style={{ marginBottom: 'clamp(60px, 10vw, 120px)' }}>
            <div className="expertise-text">
              <h2 className="heading-lg" style={{ color: '#C02509', marginBottom: 24 }}>Expertise in Sourcing Chillis</h2>
              <p className="body-text">
                Parul Exports' strategic sourcing team plays an integral role in delivering unprecedented value to our customers. Our sourcing capabilities of versatile IPM chillies & Non-IPM chillies alike; procuring directly from farmers, farm-gates, regional dealers, agri-markets etc., we are able to deliver best value measured in service, price & quality.
              </p>
            </div>
            <div className="img-block img-block--square" style={{ borderRadius: '4px' }}>
              <img src="/images/bst/sourcing.jpg" alt="Sourcing Chillis" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>

          {/* Row 2: Manufacturing (Reverse) */}
          <div className="split split--reverse" style={{ marginBottom: 'clamp(60px, 10vw, 120px)' }}>
             <div className="img-block img-block--square" style={{ borderRadius: '4px' }}>
              <img src="/images/bst/manufacturing.png" alt="Manufacturing Facility" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div className="expertise-text">
              <h2 className="heading-lg" style={{ color: '#C02509', marginBottom: 24 }}>Contract Manufacturing</h2>
              <p className="body-text">
                We offer extensive range of chilli products. Our large-scale production capacities, highly qualified production and quality control staff, state-of-the-art manufacturing facility combines to give a perfect blend. We can effortlessly deliver guaranteed IPM Chillies in Ground, Crushed & Whole forms with desired specifications.
              </p>
            </div>
          </div>

          {/* Row 3: Farming */}
          <div className="split" style={{ marginBottom: 'clamp(60px, 10vw, 120px)' }}>
            <div className="expertise-text">
              <h2 className="heading-lg" style={{ color: '#C02509', marginBottom: 24 }}>IPM Contract Farming</h2>
              <p className="body-text">
                With growing consciousness for sustainable food production, the need for holistic farming practices has grown in the last decade or so. With a hold of about 2,100 farmers and annual yield capacity of about 20,000 Tons, we can effortlessly provide food-safe, traceable, sustainable and reliable IPM Contract Farming Services to our clients.
              </p>
            </div>
            <div className="img-block img-block--square" style={{ borderRadius: '4px' }}>
              <img src="/images/bst/farming.jpg" alt="Contract Farming" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
