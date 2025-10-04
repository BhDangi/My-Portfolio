import React from "react";
import "..//App.css"; // create this file for styles
import useCustomScript from "../js/script";

const Contact = () => {
  useCustomScript();
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="section-title-container">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Have a project in mind or want to collaborate? Let's talk!
          </p>
        </div>

        <div className="contact-container">
          {/* Contact Info */}
          <div className="contact-info">
            <h3 className="contact-heading">
              Let's Build Something Amazing Together
            </h3>
            <p className="contact-text">
              I'm always open to discussing new projects, creative ideas or
              opportunities to be part of your vision. Feel free to reach out
              using any of the methods below.
            </p>

            <div className="contact-links">
              <a href="tel:+917067843122" className="contact-link">
                <div className="contact-link-icon">
                  <i className="fas fa-phone"></i>
                </div>
                <div className="contact-link-text">
                  <span className="contact-link-label">Phone</span>
                  <span className="contact-link-value">+91 7067843122</span>
                </div>
              </a>

              <a
                href="mailto:bhaveshdangi89@gmail.com"
                className="contact-link"
              >
                <div className="contact-link-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <div className="contact-link-text">
                  <span className="contact-link-label">Email</span>
                  <span className="contact-link-value">
                    bhaveshdangi89@gmail.com
                  </span>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/bhaveshdangi1/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <div className="contact-link-icon">
                  <i className="fab fa-linkedin-in"></i>
                </div>
                <div className="contact-link-text">
                  <span className="contact-link-label">LinkedIn</span>
                  <span className="contact-link-value">bhaveshdangi1</span>
                </div>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form">
            <form action="https://api.web3forms.com/submit" method="post">
              <input
                type="hidden"
                name="access_key"
                value="YOUR_ACCESS_KEY"
              />

              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="form-control"
                  placeholder="John Doe"
                  name="name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="form-control"
                  placeholder="john@example.com"
                  name="email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Your Message
                </label>
                <textarea
                  id="message"
                  className="form-control"
                  placeholder="How can I help you?"
                  name="message"
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary">
                Send Message <i className="fas fa-paper-plane"></i>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
