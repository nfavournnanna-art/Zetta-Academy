import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="logo-box">
            <span className="logo-main">ZETTA</span>
            <span className="logo-sub">ACADEMY</span>
          </div>
          <p className="footer-tagline">
            Scaling technical talent and creative mastery for tomorrow's
            economy.
          </p>
        </div>

        <div className="footer-links-grid">
          <div className="footer-column">
            <h4>Programs</h4>
            <Link to="/bootcamps">Bootcamps</Link>
            <Link to="/enterprise">Enterprise Solutions</Link>
            <Link to="/coaching">1-on-1 Coaching</Link>
          </div>
          <div className="footer-column">
            <h4>Academy</h4>
            <Link to="/about">About Us</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/blog">Tech Blog</Link>
          </div>
          <div className="footer-column">
            <h4>Legal</h4>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Zetta Academy. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
