import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const exportedItems = [
  'Premium Spices', 'Turmeric', 'Red Chili', 'Coriander', 'Cumin', 'Food Stuffs', 'Aromatic Spices'
];

export default function Home() {
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.fromTo('.home-chili-img', 
      { opacity: 0 }, 
      { opacity: 1, duration: 1.5, ease: 'power2.out' }
    );
  }, []);

  return (
    <div ref={containerRef} style={{ width: '100%', margin: 0, padding: 0 }}>
      <section style={{ position: 'relative', width: '100%', height: '100vh', overflow: 'hidden' }}>
        <img 
          className="home-chili-img" 
          src="/images/uploaded-chili.png" 
          alt="Premium Red Chilies" 
          style={{ 
            display: 'block', 
            width: '100%', 
            height: '100%',
            objectFit: 'cover'
          }} 
        />
        
        {/* ══ HERO BRAND OVERLAY ════════════════════════════════ */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'clamp(20px, 4vw, 50px)',
          zIndex: 10,
          pointerEvents: 'none',
          padding: '0 5vw'
        }}>
          {/* Column 1: Logo on Left */}
          <div style={{
            width: 'clamp(120px, 22vw, 350px)',
            height: 'clamp(120px, 22vw, 350px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <img 
              src="/images/logo-white.png" 
              alt="PE Logo" 
              style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 10px 40px rgba(0,0,0,0.4))' }} 
            />
          </div>

          {/* Column 2: Stacked Text on Right */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <h1 style={{
              fontFamily: "var(--font-display, 'Playfair Display', serif)",
              fontSize: 'clamp(3rem, 9vw, 7.5rem)',
              color: '#FBF8F1',
              margin: 0,
              lineHeight: 0.85,
              letterSpacing: '0.02em',
              textShadow: '0 10px 30px rgba(0,0,0,0.3)'
            }}>
              PARUL
            </h1>
            <h1 style={{
              fontFamily: "var(--font-display, 'Playfair Display', serif)",
              fontSize: 'clamp(3rem, 9vw, 7.5rem)',
              color: '#FBF8F1',
              margin: 0,
              lineHeight: 0.85,
              letterSpacing: '0.02em',
              textShadow: '0 10px 30px rgba(0,0,0,0.3)',
              marginTop: '0.1em'
            }}>
              EXPORTS
            </h1>
          </div>
        </div>
      </section>

      {/* ══ DEDICATED EXPORT SCROLLER ════════════════════════════ */}
      <section className="product-scroller" style={{ backgroundColor: '#E9730E' }}>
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

      {/* ══ ABOUT US SECTION (F5F0EB) ════════════════════════ */}
      <section className="main-content section section--cream" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '100px 0' }}>
        <div className="container split" style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center' }}>
          
          <div className="about-text" style={{ textAlign: 'left' }}>
            <p className="eyebrow" style={{ color: '#C02509', marginBottom: 20 }}>About Parul Exports</p>
            <h2 className="heading-xl" style={{
              color: '#C02509',
              marginBottom: 24
            }}>
              A Legacy of Excellence in <em>Global Trade.</em>
            </h2>
            <div className="line line--short" style={{ backgroundColor: '#C02509', opacity: 0.2, marginBottom: 28 }} />

            <p className="body-text" style={{ color: '#C02509', marginBottom: 20 }}>
              At <span style={{ textDecoration: 'underline', textUnderlineOffset: '4px' }}>Parul Exports</span>, we pride ourselves on our unwavering dedication to <span style={{ fontStyle: 'italic', fontWeight: 500, letterSpacing: '0.02em' }}>quality, sustainability, and customer satisfaction</span>. Our eco-friendly practices ensure that every shipment meets the highest international standards.
            </p>
          </div>

          <div className="about-image" style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
             <img src="/images/transparent-chilies.png" alt="Exploding Spices" style={{ width: '100%', maxWidth: '600px', height: 'auto', objectFit: 'contain', mixBlendMode: 'multiply' }} />
          </div>

        </div>
      </section>
    </div>
  );
}
