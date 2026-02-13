import React from 'react';
import '../Styling/Footer.css';
import { FaInstagram, FaFacebookF, FaLinkedinIn } from 'react-icons/fa'; // Social media icons

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">

        {/* Main heading and company description */}
        <div className="footer-top">
          <h2 className="footer-brand-title">Buy Eyewear from Eyeclic</h2>
          <p className="footer-description">
            Eyeclic is an eyewear company focused on making good vision easy and affordable for everyone.
            We use technology to improve how eyewear is supplied and delivered. Our products include
            prescription glasses, sunglasses, contact lenses, and accessories, all designed to suit different needs and styles.
          </p>
        </div>

        {/* Links / Navigation sections grid */}
        <div className="footer-links-grid">

          {/* Column 1: Product Categories */}
          <div className="footer-column">
            <h3>CATEGORIES</h3>
            <ul>
              <li>Eyeglasses</li>
              <li>Sunglasses</li>
              <li>Screen Glasses</li>
              <li>Reading Glasses</li>
              <li>Contact Lenses</li>
              <li>Accessories</li>
            </ul>
          </div>

          {/* Column 2: Popular Brands */}
          <div className="footer-column">
            <h3>BRANDS</h3>
            <ul>
              <li>Eyeclic</li>
              <li>Fila</li>
              <li>Globus</li>
              <li>CK</li>
              <li>Opium</li>
              <li>Ray-Ban</li>
            </ul>
          </div>

          {/* Column 3: Support & Information */}
          <div className="footer-column">
            <h3>SUPPORT</h3>
            <ul>
              <li>About Us</li>
              <li>Contact Us</li>
              <li>Customer Support</li>
              <li>Maintenance Guide</li>
              <li>Frame Size Guide</li>
            </ul>
          </div>

          {/* Column 4: App download links */}
          <div className="footer-column app-links">
            <div className="store-buttons">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Google Play Store"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                alt="Apple App Store"
              />
            </div>
            <p className="download-text">
              Download Eyeclic App to buy Eyeglasses, Sunglasses and Contact Lenses
            </p>
          </div>
        </div>

        {/* Bottom section: Copyright, legal links & social media */}
        <div className="footer-bottom">
          <div className="bottom-left">
            <span>T&C</span>
            <span>Privacy</span>
          </div>

          <div className="bottom-right">
            <span>Version 1.0.0 | Follow Us</span>
            <div className="social-icons">
              <FaInstagram />
              <FaFacebookF />
              <FaLinkedinIn />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;