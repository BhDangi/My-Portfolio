import React from "react";
import "..//App.css"; // create this file for styles
import useCustomScript from "../js/script";

const About = () => {
  useCustomScript();
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="section-title-container">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Get to know more about my background, skills, and what drives me
          </p>
        </div>

        <div className="about-container">
          {/* About Content */}
          <div className="about-content">
            <div className="about-tagline">About Me</div>
            <h3 className="about-heading">
              Software Developer | Automation Engineer | AI Enthusiast
            </h3>

            <p className="about-text">
              I'm <strong>Bhavesh Dangi</strong>, a final-year Computer Engineering student at Presidency
              University, Bangalore, graduating in May 2025 with a minor in Artificial Intelligence and
              Machine Learning (CGPA: 8.01). I’m passionate about building impactful digital solutions
              that combine clean code, scalability, and innovation.
            </p>

            <p className="about-text">
              Currently, I work as an <strong>Automation Engineer at LG Soft India</strong>, designing
              large-scale automation frameworks for Smart TVs with CI/CD pipelines, Docker, MySQL-driven
              schedulers, and LLM-powered visual validation to accelerate testing efficiency and boost
              release velocity.
            </p>

            <p className="about-text">
              Previously, as an <strong>AI Software Intern at Soven</strong>, I engineered NLP pipelines
              using transformer models (BERT, Attention) to automate requirement analysis and dependency
              mapping, improving project planning efficiency significantly.
            </p>

            <p className="about-text">
              Beyond work, I’ve built full-stack projects like <strong>AgriDirect</strong>, a
              farmer-to-buyer marketplace, and <strong>Wanderlust</strong>, a hotel booking platform with
              AI chatbot integration. These projects reflect my ability to integrate ReactJS, Spring Boot,
              MySQL/PostgreSQL, and cloud platforms like AWS to deliver real-world solutions.
            </p>

            <p className="about-text">
              I’m also a problem solver, having solved 300+ LeetCode and 500+ DSA problems, and a continuous
              learner with a <strong>Google Cloud Generative AI Certification</strong>. My mission is to grow
              as a developer while creating technology that empowers people and drives innovation.
            </p>

            {/* Skills */}
            <div className="skills-container">
              {/* Languages */}
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://www.vectorlogo.zone/logos/java/java-icon.svg" alt="Java" />
                </div>
                <div className="skill-name">Java</div>
              </div>
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" />
                </div>
                <div className="skill-name">Python</div>
              </div>
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg" alt="SQL" />
                </div>
                <div className="skill-name">SQL</div>
              </div>
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" />
                </div>
                <div className="skill-name">HTML5</div>
              </div>
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" />
                </div>
                <div className="skill-name">CSS3</div>
              </div>
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" />
                </div>
                <div className="skill-name">JavaScript</div>
              </div>
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" alt="Linux" />
                </div>
                <div className="skill-name">Linux</div>
              </div>

              {/* Frameworks */}
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" alt="Spring Boot" />
                </div>
                <div className="skill-name">Spring Boot</div>
              </div>
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="ReactJS" />
                </div>
                <div className="skill-name">ReactJS</div>
              </div>
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" alt="PostgreSQL" />
                </div>
                <div className="skill-name">PostgreSQL</div>
              </div>
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="MongoDB" />
                </div>
                <div className="skill-name">MongoDB</div>
              </div>
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="NodeJS" />
                </div>
                <div className="skill-name">NodeJS</div>
              </div>
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" alt="NextJS" />
                </div>
                <div className="skill-name">NextJS</div>
              </div>
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/rest-api-icon.png" alt="REST API" />
                </div>
                <div className="skill-name">REST API</div>
              </div>

              {/* Tools */}
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_Web_Services_Logo.svg" alt="AWS" />
                </div>
                <div className="skill-name">AWS</div>
              </div>
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" alt="Postman" />
                </div>
                <div className="skill-name">Postman</div>
              </div>
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/4/4e/New_Power_BI_Logo.svg" alt="Power BI" />
                </div>
                <div className="skill-name">Power BI</div>
              </div>
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" alt="Azure" />
                </div>
                <div className="skill-name">Azure</div>
              </div>
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" alt="Docker" />
                </div>
                <div className="skill-name">Docker</div>
              </div>
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg" alt="Jira" />
                </div>
                <div className="skill-name">Jira</div>
              </div>
              <div className="skill-item">
                <div className="skill-icon">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git" />
                </div>
                <div className="skill-name">Git</div>
              </div>
            </div>
          </div>

          {/* Image Section */}
          <div className="about-visual">
            <div className="about-image-container">
              <div className="about-image-bg"></div>
              <img src="../images/hero-section.jpg" alt="About" className="about-image" />
            </div>
            <div className="about-decorations">
              <div className="about-decoration"></div>
              <div className="about-decoration"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
