import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FoodIcon from './FoodIcon';
import './Home.css';
import './About.css';
import './Products.css';

gsap.registerPlugin(ScrollTrigger);

const IMG = '/images/products';

// Each product has a photo (`img`) or, until there is one, a line drawing (`icon`).
// `inquiry` must match a Product Interest option on the Contact page
const PRODUCTS = [
  { name: 'Premium Spices', group: 'Spices', inquiry: 'Spices', img: `${IMG}/premium-spices.jpg`,
    desc: 'An array of aromatic spices curated to meet the diverse needs of the global food industry.' },
  { name: 'Turmeric', group: 'Spices', inquiry: 'Spices', img: `${IMG}/turmeric.jpg`,
    desc: 'Renowned for its warmth and golden colour, sourced from the finest farms in India.' },
  { name: 'Red Chili', group: 'Spices', inquiry: 'Spices', img: `${IMG}/red-chili.jpg`,
    desc: 'Hand-picked dried red chillies and ground powders, rich in colour and heat.' },
  { name: 'Coriander', group: 'Spices', inquiry: 'Spices', img: `${IMG}/coriander.jpg`,
    desc: 'Carefully selected coriander seeds and powder with a fresh, subtle aroma.' },
  { name: 'Cumin', group: 'Spices', inquiry: 'Spices', img: `${IMG}/cumin.jpg`,
    desc: 'Fine cumin seeds, essential for bringing the warmth of India to the global market.' },
  { name: 'Aromatic Spices', group: 'Spices', inquiry: 'Spices', img: `${IMG}/aromatic-spices.jpg`,
    desc: 'Star anise, cardamom, peppercorns, cloves and more, whole and ground, true to origin.' },
  { name: 'Blended Spices', group: 'Spices', inquiry: 'Spices', img: '/images/hero-spices.png',
    desc: 'Ready-to-use Indian masala blends, mixed for balanced flavour and aroma.' },
  { name: 'Food Stuffs', group: 'Food Stuffs', inquiry: 'Food Stuffs', img: `${IMG}/food-stuffs.jpg`,
    desc: 'Pulses, lentils, beans and grains, cleaned, graded and packed for export.' },
  { name: 'Pickles', group: 'Food Stuffs', inquiry: 'Food Stuffs', icon: 'pickles',
    desc: 'Traditional Indian pickles in a range of regional flavours.' },
  { name: 'Chutneys', group: 'Food Stuffs', inquiry: 'Food Stuffs', icon: 'chutney',
    desc: 'Sweet, tangy and spicy chutneys for the table and for cooking.' },
  { name: 'Bakery Products', group: 'Food Stuffs', inquiry: 'Food Stuffs', icon: 'bakery',
    desc: 'Biscuits, rusks and other baked goods packed for export.' },
  { name: 'Namkeens', group: 'Food Stuffs', inquiry: 'Food Stuffs', icon: 'namkeen',
    desc: 'Crisp, savoury Indian snacks and mixes for every taste.' },
  { name: 'FMCG Products', group: 'Food Stuffs', inquiry: 'Food Stuffs', icon: 'fmcg',
    desc: 'Everyday packaged consumer goods sourced from India.' },
  { name: 'Edible Oils', group: 'Food Stuffs', inquiry: 'Food Stuffs', icon: 'oil',
    desc: 'Cooking oils for retail, wholesale and food service buyers.' },
  { name: 'Indian Grocery Items', group: 'Food Stuffs', inquiry: 'Food Stuffs', icon: 'grocery',
    desc: 'Indian kitchen staples for grocers and wholesalers overseas.' },
  { name: 'Fruit Pulps', group: 'Food Stuffs', inquiry: 'Food Stuffs', icon: 'pulp',
    desc: 'Indian fruit pulps for beverages, desserts and food processing.' },
  { name: 'Jaggery Products', group: 'Food Stuffs', inquiry: 'Food Stuffs', icon: 'jaggery',
    desc: 'Traditional Indian jaggery in a choice of forms.' },
  { name: 'Tea & Tea Premix', group: 'Food Stuffs', inquiry: 'Food Stuffs', icon: 'tea',
    desc: 'Indian teas and convenient premixes, ready to brew or stir.' },
  { name: 'Coffee & Coffee Premix', group: 'Food Stuffs', inquiry: 'Food Stuffs', icon: 'coffee',
    desc: 'Coffees and easy-to-prepare premixes for home and food service.' },
  { name: 'Carbonated Beverages', group: 'Food Stuffs', inquiry: 'Food Stuffs', icon: 'soda',
    desc: 'Fizzy soft drinks and refreshing Indian flavours.' },
  { name: 'Indian Sweets', group: 'Food Stuffs', inquiry: 'Food Stuffs', icon: 'sweets',
    desc: 'Classic Indian mithai for festivals, gifting and every day.' },
  { name: 'Handicrafts', group: 'Home & Crafts', inquiry: 'Handicrafts', img: `${IMG}/handicrafts.jpg`,
    desc: 'Masks, cane and bamboo work and other pieces hand-made by Indian artisans.' },
  { name: 'Pooja Articles', group: 'Home & Crafts', inquiry: 'Pooja Articles', img: `${IMG}/pooja-articles.jpg`,
    desc: 'Thalis, diyas, lamps and ritual essentials for prayer and festive occasions.' },
  { name: 'Decorative Articles', group: 'Home & Crafts', inquiry: 'Decorative Articles', img: `${IMG}/decorative-articles.jpg`,
    desc: 'Vases, wall hangings and accent pieces that bring Indian craftsmanship into the home.' },
  { name: 'Household Utensils', group: 'Home & Crafts', inquiry: 'Household Utensils', img: `${IMG}/household-utensils.jpg`,
    desc: 'Traditional brass, copper and steel vessels for everyday kitchen and home use.' },
  { name: 'Clay Articles', group: 'Home & Crafts', inquiry: 'Clay Articles', img: `${IMG}/clay-articles.jpg`,
    desc: 'Terracotta pots, diyas and earthenware, shaped by hand from natural clay.' },
];

const FILTERS = ['All', 'Spices', 'Food Stuffs', 'Home & Crafts'];

// Hand-torn paper edge (deterministic)
const tornPath = (() => {
  let seed = 13;
  const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  let d = 'M0 60 L0 24';
  for (let x = 0; x <= 1440; x += 6 + rand() * 10) {
    d += ` L${x.toFixed(1)} ${(14 + rand() * 16 + Math.sin(x / 90) * 4).toFixed(1)}`;
  }
  return d + ' L1440 22 L1440 60 Z';
})();

const INTERVAL = 4000; // ms between automatic slides

// Time-based product carousel: auto-advances, loops, pauses on hover/focus/hidden tab,
// waits longer after manual use, swipeable, and respects reduced-motion settings.
function ProductCarousel({ items }) {
  const trackRef = useRef(null);
  const holdUntil = useRef(0);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  const metrics = () => {
    const track = trackRef.current;
    const card = track?.children[0];
    if (!track || !card) return { step: 1, perView: 1, max: 0 };
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = card.offsetWidth + gap;
    const perView = Math.max(1, Math.round((track.clientWidth + gap) / step));
    return { step, perView, max: Math.max(0, items.length - perView) };
  };

  const goTo = (i, { manual = false } = {}) => {
    const track = trackRef.current;
    if (!track) return;
    const { step, max } = metrics();
    const target = i > max ? 0 : i < 0 ? max : i;
    track.scrollTo({ left: target * step, behavior: reduceMotion ? 'auto' : 'smooth' });
    setIndex(target);
    if (manual) holdUntil.current = Date.now() + INTERVAL * 2;
  };

  // How many cards fit at once (3 desktop / 2 tablet / 1 phone), kept in sync on resize
  const [perView, setPerView] = useState(1);
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const ro = new ResizeObserver(() => setPerView(metrics().perView));
    ro.observe(track);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the counter in sync when the visitor swipes / scrolls
  const onScroll = () => {
    const { step } = metrics();
    setIndex(Math.round(trackRef.current.scrollLeft / step));
  };

  // The timer
  useEffect(() => {
    if (reduceMotion || paused) return undefined;
    const id = setInterval(() => {
      if (document.hidden || Date.now() < holdUntil.current) return;
      setIndex((i) => {
        const { step, max } = metrics();
        const next = i >= max ? 0 : i + 1;
        trackRef.current?.scrollTo({ left: next * step, behavior: 'smooth' });
        return next;
      });
    }, INTERVAL);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, reduceMotion, items]);

  const last = Math.min(items.length, index + perView);
  const pad = (n) => String(n).padStart(2, '0');

  return (
    <div
      className={`pr-carousel${paused ? ' is-paused' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}
      aria-roledescription="carousel"
      aria-label="Our products"
    >
      <div
        className="pr-track"
        ref={trackRef}
        onScroll={onScroll}
        onPointerDown={() => { holdUntil.current = Date.now() + INTERVAL * 2; }}
        aria-live="off"
      >
        {items.map((p, i) => (
          <article
            className="pr-card"
            key={p.name}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}: ${p.name}`}
          >
            <div className="pr-card__media">
              {p.img ? <img src={p.img} alt={p.name} loading="lazy" /> : <FoodIcon name={p.icon} />}
            </div>
            <div className="pr-card__body">
              <p className="pr-card__group">{p.group}</p>
              <h3 className="pr-card__name">{p.name}</h3>
              <p className="pr-card__desc">{p.desc}</p>
              <Link to={`/contact?product=${encodeURIComponent(p.inquiry)}`} className="pr-card__link">
                Enquire <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="pr-controls">
        <p className="pr-count" aria-live="polite">
          <strong>{pad(index + 1)}{last > index + 1 ? `–${pad(last)}` : ''}</strong> / {pad(items.length)}
        </p>
        <div className="pr-progress" aria-hidden="true">
          {!reduceMotion && items.length > perView && (
            <span key={`${index}-${items.length}`} style={{ animationDuration: `${INTERVAL}ms` }} />
          )}
        </div>
        <div className="pr-arrows">
          <button type="button" className="pr-arrow" onClick={() => goTo(index - 1, { manual: true })} aria-label="Previous products">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
          </button>
          <button type="button" className="pr-arrow" onClick={() => goTo(index + 1, { manual: true })} aria-label="Next products">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const pageRef = useRef(null);
  const [filter, setFilter] = useState('All');

  const visible = useMemo(
    () => (filter === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.group === filter)),
    [filter],
  );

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

  // Gentle fade-in whenever the filter changes
  useEffect(() => {
    gsap.fromTo('.pr-track', { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power2.out' });
  }, [filter]);

  return (
    <div className="pe-home ab-page pr-page" ref={pageRef}>
      {/* ══ HERO ══════════════════════════════════════════════ */}
      <section className="ab-hero">
        <img className="ab-hero__bg" src={`${IMG}/premium-spices.jpg`} alt="Market display of colourful whole and ground Indian spices" />
        <div className="ab-hero__shade" aria-hidden="true" />

        <div className="ab-hero__content">
          <p className="ab-hero__eyebrow">Our Products</p>
          <h1 className="ab-hero__title">Aromatic<br />&amp; Sourced</h1>
          <span className="ab-hero__ornament" aria-hidden="true"><i /><b /><i /></span>
          <p className="ab-hero__lead">
            Discover the essence of India’s rich heritage through our carefully curated collection of spices,
            food stuffs and handcrafted goods.
          </p>
        </div>

        <svg className="pe-hero__torn" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
          <path d={tornPath} className="pe-hero__torn-shadow" transform="translate(0 -3)" />
          <path d={tornPath} className="pe-hero__torn-paper" />
        </svg>
      </section>

      {/* ══ CATALOGUE ═════════════════════════════════════════ */}
      <section className="pr-catalogue">
        <div className="ab-wrap">
          <div className="ab-head ab-reveal">
            <p className="ab-eyebrow">The Collection</p>
            <h2 className="ab-title">What We Export</h2>
          </div>

          <div className="pr-filters" role="tablist" aria-label="Filter products">
            {FILTERS.map((f) => {
              const count = f === 'All' ? PRODUCTS.length : PRODUCTS.filter((p) => p.group === f).length;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={filter === f}
                  className={`pr-filter${filter === f ? ' is-active' : ''}`}
                  onClick={() => setFilter(f)}
                >
                  {f} <span>{count}</span>
                </button>
              );
            })}
          </div>

          {/* key resets the carousel to the first card whenever the filter changes */}
          <ProductCarousel key={filter} items={visible} />
        </div>
      </section>

      {/* ══ PACKAGING ═════════════════════════════════════════ */}
      <section className="pr-pack">
        <div className="ab-wrap pr-pack__grid">
          <div className="pr-pack__media ab-reveal">
            <img src="/images/packaging.png" alt="Packed spice sacks ready for export" loading="lazy" />
          </div>
          <div className="pr-pack__text ab-reveal">
            <p className="ab-eyebrow pr-eyebrow-left">Bespoke Services</p>
            <h2 className="ab-title">Custom Packaging</h2>
            <p className="pr-pack__body">
              Every buyer has unique requirements. We provide personalised packing services, from bulk export
              sacks to private-label retail packs, tailored to your market.
            </p>
            <Link to="/contact" className="ab-link">Discuss your requirement <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      {/* ══ CTA ═══════════════════════════════════════════════ */}
      <section className="pr-cta">
        <div className="ab-wrap ab-reveal">
          <p className="ab-eyebrow">Partner With Us</p>
          <h2 className="ab-title">Build your legacy with us.</h2>
          <p className="pr-cta__text">
            Whether you’re a food manufacturer, wholesaler, or retailer, we invite you to experience the difference
            that Parul Exports can bring to your business.
          </p>
          <Link to="/contact" className="pr-cta__btn">Get a Quote <span aria-hidden="true">→</span></Link>

        </div>
      </section>
    </div>
  );
}
