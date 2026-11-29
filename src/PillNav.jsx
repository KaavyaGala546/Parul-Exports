import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './PillNav.css';

const PillNav = ({ logo = '/images/logo.png', logoAlt = 'Parul Exports', items, activeHref, cta = { label: 'Get a Quote', href: '/contact' } }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const overHero = ['/', '/about', '/products', '/contact'].includes(activeHref);
  const solid = scrolled || mobileOpen || !overHero;

  return (
    <header className={`pe-nav${solid ? ' is-solid' : ''}${mobileOpen ? ' is-open' : ''}`}>
      <nav className="pe-nav__bar" aria-label="Primary">
        <Link to="/" className="pe-nav__logo" aria-label="Parul Exports home">
          <img src={logo} alt={logoAlt} />
        </Link>

        <ul className="pe-nav__links">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                to={item.href}
                className={`pe-nav__link${activeHref === item.href ? ' is-active' : ''}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link to={cta.href} className="pe-nav__cta">{cta.label}</Link>
          </li>
        </ul>

        <button
          className="pe-nav__burger"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <span />
          <span />
        </button>
      </nav>

      <ul className="pe-nav__mobile">
        {[...items, cta].map((item) => (
          <li key={item.href + item.label}>
            <Link
              to={item.href}
              className={`pe-nav__mobile-link${activeHref === item.href ? ' is-active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </header>
  );
};

export default PillNav;
