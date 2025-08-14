import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <h3 className="footer-brand">HealthSync</h3>
          <div className="footer-links">
            <a href="/privacy" className="footer-link">Privacy Policy</a>
            <a href="/terms" className="footer-link">Terms of Service</a>
            <a href="/support" className="footer-link">Support</a>
            <a href="/contact" className="footer-link">Contact Us</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 HealthSync. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
