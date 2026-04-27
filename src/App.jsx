import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import PillNav from './PillNav';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Contact from './pages/Contact';
import Footer from './Footer';
import './App.css';

function NavWrapper() {
  const location = useLocation();

  const isAbout = location.pathname === '/about';
  const activeColor = isAbout ? '#3D4A2C' : '#C02509'; // Switch to Olive on About page

  return (
    <PillNav
      logo="/images/logo.png"
      logoAlt="Parul Exports"
      items={[
        { label: 'Home', href: '/' },
        { label: 'About', href: '/about' },
        { label: 'Products', href: '/products' },
        { label: 'Contact', href: '/contact' }
      ]}
      activeHref={location.pathname}
      className="custom-nav"
      ease="power2.easeOut"
      baseColor="#F5F0EB"
      pillColor={activeColor}
      hoveredPillTextColor={activeColor}
      pillTextColor="#F5F0EB"
      theme="light"
      initialLoadAnimation={true}
    />
  );
}

import { useEffect } from 'react';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <NavWrapper />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
