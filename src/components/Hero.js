import React from "react";
import "..//App.css"; // create this file for styles
import useCustomScript from "../js/script";

const Hero = () => {
  useCustomScript();
  return (
    <section className="hero" id="home">
      <div className="hero-background"></div>
      <div className="container hero-container">
        {/* Hero Content */}
        <div className="hero-content">
          <div className="hero-greeting">Hi there, I'm</div>
          <h1 className="hero-title">
            <span className="gradient-text">Bhavesh Dangi</span>
          </h1>
          <h2 className="hero-subtitle">Software Developer & Automation Tester</h2>
          <p className="hero-description">
            Passionate about solving complex problems through code and equally devoted to developing new tools, I bridge the worlds of software engineering and education to inspire innovation and growth.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Work <i className="fas fa-arrow-right"></i>
            </a>
            <a href="#contact" className="btn btn-outline">
              Get In Touch
            </a>
          </div>

          <div className="social-links">
            <a href="tel:+917067843122" className="social-link">
              <i className="fas fa-phone-alt"></i>
            </a>
            <a href="mailto:bhaveshdangi89@gmail.com" className="social-link">
              <i className="fas fa-envelope"></i>
            </a>
            <a href="https://www.linkedin.com/in/bhaveshdangi89/" target="_blank" className="social-link" rel="noreferrer">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="https://github.com/BhDangi" target="_blank" className="social-link" rel="noreferrer">
              <i className="fab fa-github"></i>
            </a>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="hero-visual">
          <div className="hero-visual-inner">
            <div className="hero-visual-frame">
              <img
                src="../images/profile.png"
                alt="Profile"
                style={{ width: "90%", height: "90%", objectFit: "cover", borderRadius: "15px" }}
              />
            </div>
            <div className="hero-visual-frame"></div>
            <div className="hero-visual-frame"></div>
          </div>

          <div className="hero-stats stats-3">
            <div className="hero-stats-icon">
              <i className="fas fa-code"></i>
            </div>
            <div className="hero-stats-text">
              <div className="hero-stats-label">Software Developer</div>
              <div className="hero-stats-value">LG Soft</div>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll Down</span>
        <div className="scroll-indicator-line">
          <div className="scroll-indicator-dot"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
