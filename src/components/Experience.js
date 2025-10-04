import React from "react";
import "..//App.css"; // create this file for styles
import useCustomScript from "../js/script";

const Experience = () => {
  useCustomScript();
  return (
    <section className="section experience" id="experience">
      <div className="container">
        <div className="section-title-container">
          <h2 className="section-title">Experience</h2>
          <p className="section-subtitle">
            My professional journey and educational background
          </p>
        </div>

        <div className="timeline">
          {/* Automation Engineer */}
          <div className="timeline-item">
            <div className="timeline-icon">
              <i className="fa-solid fa-person-chalkboard"></i>
            </div>
            <div className="timeline-content">
              <div className="timeline-date">February 2025 – Present</div>
              <h3 className="timeline-title">Automation Engineer</h3>
              <h4 className="timeline-subtitle">LG Soft India, Bangalore</h4>
              <p className="timeline-description">
                Architected a Java-based Smart TV automation framework containerized with Docker and deployed via CI/CD pipelines (Jenkins, GitHub Actions), enabling 1000+ parallel test executions and reducing manual testing time by 60%.
                <br /><br />
                Engineered a MySQL-driven test scheduler that dynamically allocates test cases to available TVs, optimizing hardware utilization by 40% and ensuring seamless high-volume testing.
                <br /><br />
                Integrated LLM-powered image recognition using Python and OpenCV to automate visual validation, boosting QA accuracy by 30% and streamlining Smart TV testing workflows.
              </p>
            </div>
          </div>

          {/* AI Intern */}
          <div className="timeline-item">
            <div className="timeline-icon">
              <i className="fa-solid fa-clapperboard"></i>
            </div>
            <div className="timeline-content">
              <div className="timeline-date">August 2024 - December 2024</div>
              <h3 className="timeline-title">AI Intern</h3>
              <h4 className="timeline-subtitle">Soven Developer</h4>
              <p className="timeline-description">
                Optimized machine learning models and algorithms, enhancing AI system performance by 25% and reducing error rates by 15%. Collaborated closely with cross-functional teams to ensure 100% on-time delivery of AI-integrated project components, driving a 20% improvement in overall project efficiency.
              </p>
            </div>
          </div>

          {/* Front End Software Intern */}
          <div className="timeline-item">
            <div className="timeline-icon">
              <i className="fa-solid fa-chalkboard-user"></i>
            </div>
            <div className="timeline-content">
              <div className="timeline-date">May 2024 - June 2024</div>
              <h3 className="timeline-title">Front End Software Intern</h3>
              <h4 className="timeline-subtitle">Skyscanner Company</h4>
              <p className="timeline-description">
                Contributed to the development of high-performance web interfaces, optimizing load times by 20% and ensuring consistent performance across all devices. Enhanced code reusability and streamlined development workflows, reducing redundant efforts by 50%. Spearheaded improvements that cut overall development time by 35%, accelerating delivery and boosting team productivity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
