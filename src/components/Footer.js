import React from "react";
import "..//App.css"; // create this file for styles
import useCustomScript from "../js/script";

const Footer = () => {
  useCustomScript();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-container">
          {/* Brand Section */}
          <div className="footer-brand">
            <a href="#" className="footer-logo">Bhavesh Dangi</a>
            <p className="footer-text">
              Passionate about solving complex problems through code and equally devoted to teaching and mentoring, I bridge the worlds of software engineering and education to inspire innovation and growth.
            </p>
            <div className="footer-social">
              <a href="tel:+917067843122" className="social-link">
                <i className="fas fa-phone-alt"></i>
              </a>
              <a href="mailto:bhaveshdangi89@gmail.com" className="social-link">
                <i className="fas fa-envelope"></i>
              </a>
              <a href="https://www.linkedin.com/in/bhaveshdangi1/" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="https://github.com/BhDangi" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-github"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links-container">
            <h3 className="footer-heading">Quick Links</h3>
            <div className="footer-links">
              <a href="#home" className="footer-link">
                <i className="fas fa-chevron-right"></i> Home
              </a>
              <a href="#about" className="footer-link">
                <i className="fas fa-chevron-right"></i> About
              </a>
              <a href="#projects" className="footer-link">
                <i className="fas fa-chevron-right"></i> My Work
              </a>
              <a href="#experience" className="footer-link">
                <i className="fas fa-chevron-right"></i> Experience
              </a>
              <a href="#achievements" className="footer-link">
                <i className="fas fa-chevron-right"></i> Achievements
              </a>
            </div>
          </div>

          {/* External Links */}
          <div className="footer-links-container">
            <h3 className="footer-heading">External Links</h3>
            <div className="footer-links">
              <a href="https://github.com/BhDangi" target="_blank" rel="noopener noreferrer" className="footer-link">
                <i className="fas fa-chevron-right"></i> GitHub
              </a>
              <a href="https://leetcode.com/u/Bhavesh_Dangi/" target="_blank" rel="noopener noreferrer" className="footer-link">
                <i className="fas fa-chevron-right"></i> Leetcode
              </a>
              <a href="https://www.udemy.com/user/bhaveshdangi89/" target="_blank" rel="noopener noreferrer" className="footer-link">
                <i className="fas fa-chevron-right"></i> Udemy
              </a>
              <a href="https://www.linkedin.com/in/bhaveshdangi1/" target="_blank" rel="noopener noreferrer" className="footer-link">
                <i className="fas fa-chevron-right"></i> LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>&copy; 2025 Bhavesh Dangi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
