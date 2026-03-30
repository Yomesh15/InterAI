import React from "react";
import "../css/footer.css";
import { Link } from "react-router-dom";
import scrollToTop from "../Function/scrollTo"

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* LEFT */}
        <div className="footer-section fs">
          <h2 className="logo">InterAI</h2>
          <p className="aii">
            AI-powered interview platform to help you practice, improve,
            and crack your dream job.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer-section fss">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/"  onClick={()=> scrollToTop()}>Home</Link></li>
            <li><Link to="/about" onClick={()=> scrollToTop()}>About</Link></li>
            <li><Link to="/services" onClick={()=> scrollToTop()}>Services</Link></li>
            <li><Link to="/contact" onClick={()=> scrollToTop()}>Contact</Link></li>
          </ul>
        </div>

        {/* FEATURES */}
        <div className="footer-section fsss">
          <h3>Features</h3>
          <ul>
            <li>AI Interviews</li>
            <li>Feedback System</li>
            <li>Performance Tracking</li>
            <li>Voice Interaction</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-section fssss">
          <h3>Contact</h3>
          <p>Email: support@interai.com</p>
          <p>Location: India</p>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} InterAI , All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;