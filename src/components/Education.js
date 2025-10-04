import React from "react";
import "..//App.css"; // create this file for styles
import useCustomScript from "../js/script";

const Education = () => {
  useCustomScript();
  return (
    <section className="section education" id="education">
      <div className="container">
        <div className="section-title-container">
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">
            My academic milestones and achievements
          </p>
        </div>

        <div className="timeline">
          {/* B.Tech */}
          <div className="timeline-item">
            <div className="timeline-icon">
              <i className="fa-solid fa-user-graduate"></i>
            </div>
            <div className="timeline-content">
              <div className="timeline-date">2021 - 2025</div>
              <h3 className="timeline-title">
                B.Tech in Computer Science Technology (AI & ML)
              </h3>
              <h4 className="timeline-subtitle">
                Presidency University, Bangalore, India
              </h4>
              <p className="timeline-description">
                CGPA: 8.01
                <br />
                Specialized in AI/ML, full-stack development, and academic
                research. Participated in tech events and team-based projects.
              </p>
            </div>
          </div>

          {/* Class XII */}
          <div className="timeline-item">
            <div className="timeline-icon">
              <i className="fa-solid fa-school"></i>
            </div>
            <div className="timeline-content">
              <div className="timeline-date">2020 - 2021</div>
              <h3 className="timeline-title">Class XII - CBSE</h3>
              <h4 className="timeline-subtitle">
                Jawahar Navodaya Vidyalaya, India
              </h4>
              <p className="timeline-description">
                Percentage: 84%
                <br />
                Focus on science and mathematics, developed strong analytical
                skills.
              </p>
            </div>
          </div>

          {/* Class X */}
          <div className="timeline-item">
            <div className="timeline-icon">
              <i className="fa-solid fa-book-open-reader"></i>
            </div>
            <div className="timeline-content">
              <div className="timeline-date">2018 - 2019</div>
              <h3 className="timeline-title">Class X - CBSE</h3>
              <h4 className="timeline-subtitle">
                Jawahar Navodaya Vidyalaya, India
              </h4>
              <p className="timeline-description">
                Percentage: 87%
                <br />
                Achieved academic excellence in foundational subjects.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
