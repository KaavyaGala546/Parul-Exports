import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Home.css';
import './About.css';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

const EMAIL = 'info@parulexports.com';
const PHONES = [
  { label: '+91 98204 37298', href: 'tel:+919820437298' },
  { label: '+91 98197 55856', href: 'tel:+919819755856' },
];
const MAP_QUERY = encodeURIComponent('Karmastambh Industrial Estate, LBS Road, Vikhroli West, Mumbai 400083, India');
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`;

const PRODUCTS = [
  'Spices', 'Food Stuffs', 'Handicrafts', 'Pooja Articles',
  'Decorative Articles', 'Household Utensils', 'Clay Articles', 'Other',
];

// Hand-torn paper edge (deterministic)
const tornPath = (() => {
  let seed = 9;
  const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  let d = 'M0 60 L0 24';
  for (let x = 0; x <= 1440; x += 6 + rand() * 10) {
    d += ` L${x.toFixed(1)} ${(14 + rand() * 16 + Math.sin(x / 90) * 4).toFixed(1)}`;
  }
  return d + ' L1440 22 L1440 60 Z';
})();

const ICONS = {
  phone: <path d="M5 3h3.5l1.8 4.6-2.4 1.5a12 12 0 0 0 6 6l1.5-2.4L20 14.5V18a2 2 0 0 1-2.2 2A16 16 0 0 1 3 5.2 2 2 0 0 1 5 3Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></>,
  pin: <><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="10" r="2.6" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  copy: <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></>,
};
const Icon = ({ name }) => <svg viewBox="0 0 24 24" aria-hidden="true" className="ct-ico">{ICONS[name]}</svg>;

const EMPTY = { name: '', company: '', email: '', phone: '', product: '', message: '' };

export default function Contact() {
  const pageRef = useRef(null);
  // Pre-select the product when arriving from a product's "Enquire" link (?product=…)
  const [form, setForm] = useState(() => {
    const q = new URLSearchParams(window.location.search).get('product');
    return { ...EMPTY, product: PRODUCTS.includes(q) ? q : '' };
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.ab-hero__bg', { scale: 1.06, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.8, ease: 'power2.out' });
      gsap.fromTo('.ab-hero__content > *', { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, delay: 0.25, ease: 'power3.out' });
      gsap.utils.toArray('.ab-reveal').forEach((el) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: 'top 85%' },
          opacity: 0, y: 40, duration: 0.9, ease: 'power3.out',
        });
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = 'Please enter your name.';
    if (!form.email.trim()) er.email = 'Please enter your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = 'Please enter a valid email address.';
    if (!form.message.trim()) er.message = 'Please tell us a little about your requirement.';
    return er;
  };

  // No backend yet: open the visitor's email app with the inquiry pre-filled.
  const handleSubmit = (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    const firstError = Object.keys(er)[0];
    if (firstError) {
      document.getElementById(`ct-${firstError}`)?.focus();
      return;
    }
    const subject = `Export inquiry${form.product ? ` – ${form.product}` : ''} from ${form.name}`;
    const lines = [`Name: ${form.name}`];
    if (form.company) lines.push(`Company: ${form.company}`);
    lines.push(`Email: ${form.email}`);
    if (form.phone) lines.push(`Phone: ${form.phone}`);
    if (form.product) lines.push(`Product interest: ${form.product}`);
    lines.push('', form.message);
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    setSent(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const field = (name, label, props = {}) => (
    <div className={`ct-field${errors[name] ? ' has-error' : ''}`}>
      <label htmlFor={`ct-${name}`}>
        {label}
      </label>
      <input
        id={`ct-${name}`}
        name={name}
        value={form[name]}
        onChange={update}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `ct-${name}-err` : undefined}
        {...props}
      />
      {errors[name] && <p className="ct-error" id={`ct-${name}-err`}>{errors[name]}</p>}
    </div>
  );

  return (
    <div className="pe-home ab-page ct-page" ref={pageRef}>
      {/* ══ HERO ══════════════════════════════════════════════ */}
      <section className="ab-hero ct-hero">
        <img
          className="ab-hero__bg"
          src="/images/red-chili.png"
          alt="Dried red chillies and chilli flakes on a slate board"
        />
        <div className="ab-hero__shade" aria-hidden="true" />

        <div className="ab-hero__content">
          <p className="ab-hero__eyebrow">Contact Us</p>
          <h1 className="ab-hero__title">Let’s Build a<br />Flavorful Future</h1>
          <span className="ab-hero__ornament" aria-hidden="true"><i /><b /><i /></span>
          <p className="ab-hero__lead">
            Speak with our export team about sourcing, custom packing and shipping to your market.
          </p>
        </div>

        <svg className="pe-hero__torn" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
          <path d={tornPath} className="pe-hero__torn-shadow" transform="translate(0 -3)" />
          <path d={tornPath} className="pe-hero__torn-paper" />
        </svg>
      </section>

      {/* ══ CONTACT ═══════════════════════════════════════════ */}
      <section className="ct-main">
        <div className="ab-wrap ct-main__grid">
          {/* Details */}
          <div className="ct-details ab-reveal">
            <p className="ab-eyebrow ct-eyebrow-left">Get in Touch</p>
            <h2 className="ab-title">Join us on our journey.</h2>
            <p className="ct-details__intro">
              Share your requirement and our team will get back to you with product details, specifications and pricing.
            </p>

            <dl className="ct-list">
              <div className="ct-list__row">
                <dt><Icon name="phone" />Phone</dt>
                <dd>{PHONES.map((p) => <a key={p.href} href={p.href}>{p.label}</a>)}</dd>
              </div>
              <div className="ct-list__row">
                <dt><Icon name="mail" />Email</dt>
                <dd>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  <button type="button" className={`ct-mini${copied ? ' is-done' : ''}`} onClick={copyEmail}>
                    <Icon name={copied ? 'check' : 'copy'} /> {copied ? 'Copied' : 'Copy'}
                  </button>
                </dd>
              </div>
              <div className="ct-list__row">
                <dt><Icon name="pin" />Head Office</dt>
                <dd>
                  <address>Gd5 Karmastambh Industrial Estate,<br />LBS Road, Vikhroli West,<br />Mumbai 400083, India</address>
                  <a href={DIRECTIONS} target="_blank" rel="noreferrer" className="ct-mini">
                    Get directions <Icon name="arrow" />
                  </a>
                </dd>
              </div>
              <div className="ct-list__row">
                <dt><Icon name="clock" />Hours</dt>
                <dd><span>Monday – Friday</span><span>9:00 AM – 6:00 PM IST</span></dd>
              </div>
            </dl>
          </div>

          {/* Form */}
          <div className="ct-form-card ab-reveal">
            {sent ? (
              <div className="ct-sent" role="status">
                <span className="ct-sent__icon"><Icon name="check" /></span>
                <h3>Your inquiry is ready to send</h3>
                <p>
                  We have opened your email app with the details filled in. Just press <strong>Send</strong>.
                  If nothing opened, email us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                </p>
                <button type="button" className="ab-link" onClick={() => { setSent(false); setForm(EMPTY); }}>
                  Start a new inquiry <span aria-hidden="true">→</span>
                </button>
              </div>
            ) : (
              <form className="ct-form" onSubmit={handleSubmit} noValidate>
                <p className="ct-form__title">Send an Inquiry</p>

                <div className="ct-row">
                  {field('name', 'Full Name *', { type: 'text', autoComplete: 'name' })}
                  {field('email', 'Email *', { type: 'email', autoComplete: 'email' })}
                </div>
                <div className="ct-row">
                  {field('company', 'Company', { type: 'text', autoComplete: 'organization' })}
                  {field('phone', 'Phone', { type: 'tel', autoComplete: 'tel' })}
                </div>
                <div className="ct-field">
                  <label htmlFor="ct-product">Product Interest</label>
                  <select id="ct-product" name="product" value={form.product} onChange={update}>
                    <option value="">Select a category</option>
                    {PRODUCTS.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>

                <div className={`ct-field${errors.message ? ' has-error' : ''}`}>
                  <label htmlFor="ct-message">Message *</label>
                  <textarea
                    id="ct-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={update}
                    placeholder="Products, quantities, packing needs…"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'ct-message-err' : undefined}
                  />
                  {errors.message && <p className="ct-error" id="ct-message-err">{errors.message}</p>}
                </div>

                <button type="submit" className="ct-submit">
                  Send Inquiry <Icon name="arrow" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
