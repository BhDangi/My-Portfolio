import React from "react";
import "..//App.css"; // create this file for styles
import useCustomScript from "../js/script";

const Achievements = () => {
  useCustomScript();
  return (
    <section className="section achievements" id="achievements">
      <div className="container">
        <div className="section-title-container">
          <h2 className="section-title">Achievements</h2>
          <p className="section-subtitle">
            Recognitions and milestones I've reached along my journey
          </p>
        </div>

        <div className="achievements-container">
          {/* Freelancing */}
            <div className="achievement-card">
              <div className="achievement-icon">
                <i className="fas fa-code"></i>
              </div>
              <h3 className="achievement-title">
                Freelance Full-Stack Developer
              </h3>
              <p className="achievement-description">
                Completed 10+ freelance projects across Java, Spring Boot, React, and
                Node.js. Focused on building full-stack applications, debugging complex
                issues, optimizing APIs, and improving scalability for clients worldwide.
              </p>
            </div>

          {/* Coding */}
          <div className="achievement-card">
            <div className="achievement-icon">
              <i className="fa-solid fa-code-merge"></i>
            </div>
            <h3 className="achievement-title">
              Coding & Open-Source Contributions
            </h3>
            <p className="achievement-description">
              Solved 300+ LeetCode problems and 500+ DSA problems. Contributed
              to personal and open-source projects on GitHub, showcasing
              full-stack applications and reusable code libraries to help the
              developer community.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
