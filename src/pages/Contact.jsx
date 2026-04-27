import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.page-hero .eyebrow', { opacity: 0, y: 20, duration: 0.8 }, 0.2)
        .from('.page-hero__title-line', { y: '110%', duration: 1.2, stagger: 0.12 }, 0.4);

      gsap.from('.contact-form .form-group', {
        scrollTrigger: { trigger: '.contact-form', start: 'top 80%' },
        opacity: 0, y: 30, stagger: 0.08, duration: 0.6, ease: 'power3.out'
      });
      gsap.from('.contact-form .btn', {
        scrollTrigger: { trigger: '.contact-form', start: 'top 80%' },
        opacity: 0, y: 20, duration: 0.6, delay: 0.5, ease: 'power3.out'
      });
      gsap.from('.contact-details__block', {
        scrollTrigger: { trigger: '.contact-details', start: 'top 80%' },
        opacity: 0, x: 50, stagger: 0.12, duration: 0.8, ease: 'power3.out'
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('.btn');
    gsap.to(btn, {
      scale: 0.95, duration: 0.1, yoyo: true, repeat: 1, onComplete: () => {
        btn.querySelector('span:first-child').textContent = '✓ Inquiry Sent';
        gsap.fromTo(btn, { scale: 0.95 }, { scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.5)' });
        setTimeout(() => {
          btn.querySelector('span:first-child').textContent = 'Send Message';
          e.target.reset();
        }, 3000);
      }
    });
  };

  return (
    <div className="page" ref={pageRef}>

      {/* ══ HERO ══════════════════════════════════════════ */}
      <section className="page-hero section section--olive">
        <div className="container">
          <p className="eyebrow" style={{ marginBottom: 32 }}>Global Reach</p>
          <h1 className="display">
            <span className="page-hero__title-line">Let's Build a</span>
            <span className="page-hero__title-line"><em>Flavorful</em> Future.</span>
          </h1>
        </div>
      </section>

      {/* ══ MARQUEE ═══════════════════════════════════════ */}
      <div className="marquee section" style={{ background: 'var(--cream)', color: 'var(--brown)' }}>
        <div className="marquee__track">
          {['Mumbai', 'Global Trade', 'Star Export House', 'Sustainability', 'Quality Sourcing', 'Custom Packing',
            'Mumbai', 'Global Trade', 'Star Export House', 'Sustainability', 'Quality Sourcing', 'Custom Packing'
          ].map((item, i) => (
            <span className="marquee__item" key={i}>{item}</span>
          ))}
        </div>
      </div>

      {/* ══ CONTACT BODY ═════════════════════════════════ */}
      <section className="contact-section section section--cream">
        <div className="container split">
          <div>
            <p className="eyebrow" style={{ marginBottom: 20 }}>Partner Inquiry</p>
            <h2 className="heading-md" style={{ marginBottom: 40 }}>
              Join us on our<br /><em>journey.</em>
            </h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" placeholder="John Doe" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" placeholder="trade@company.com" required />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="subject">Packing Requirements</label>
                <input type="text" id="subject" placeholder="Custom packing, bulk export..." />
              </div>
              <div className="form-group">
                <label htmlFor="message">How can we help?</label>
                <textarea id="message" placeholder="Tell us about your unique requirements..." required />
              </div>
              <button type="submit" className="btn btn--dark" style={{ alignSelf: 'flex-start' }}>
                <span>Send Inquiry</span>
                <span className="btn-arrow">→</span>
              </button>
            </form>
          </div>

          <div className="contact-details">
            <div className="contact-details__block">
              <h4>Email</h4>
              <p>info@parulexports.com</p>
            </div>
            <div className="contact-details__block">
              <h4>Direct Line</h4>
              <p>+91 98765 43210</p>
            </div>
            <div className="contact-details__block">
              <h4>Headquarters</h4>
              <p>Mumbai, Maharashtra<br />India</p>
            </div>
            <div className="contact-details__block">
              <h4>Office Hours</h4>
              <p>Mon — Fri<br />9:00 AM — 6:00 PM IST</p>
            </div>
          </div>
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
