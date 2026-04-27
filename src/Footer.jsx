import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        
        <div className="footer-grid">
          {/* Brand Col */}
          <div className="footer-col brand-col">
            <h2 className="footer-brand">PARUL EXPORTS</h2>
            <p className="footer-tagline">
              A Govt. Recognized One Star Export House. Sourcing high-quality spices directly from local farmers to businesses worldwide.
            </p>
          </div>

          {/* Links Col */}
          <div className="footer-col">
            <h3 className="footer-heading">Navigate</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/products">Our Spices</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="footer-col">
            <h3 className="footer-heading">Contact Us</h3>
            <ul className="footer-info">
              <li>info@parulexports.com</li>
              <li>+91 98765 43210</li>
            </ul>
            <h3 className="footer-heading" style={{ marginTop: '32px' }}>Headquarters</h3>
            <p className="footer-info">
              Navi Mumbai, Maharashtra<br/>
              India, 400705
            </p>
          </div>

          {/* Socials Col */}
          <div className="footer-col">
            <h3 className="footer-heading">Connect</h3>
            <ul className="footer-links">
              <li><a href="#" target="_blank" rel="noreferrer">Instagram</a></li>
              <li><a href="#" target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a href="#" target="_blank" rel="noreferrer">Facebook</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Parul Exports. All Rights Reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
