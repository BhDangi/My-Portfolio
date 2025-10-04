import React from "react";
import "..//App.css"; // create this file for styles
import useCustomScript from "../js/script";

const projectsData = [
  {
    title: "Build REST APIs with Spring and Spring Boot",
    description:
      "In this course, you will learn how to create production grade REST API that connects to the MySQL database through JPA/Hibernate",
    image: "/images/rest-api-image.png",
    tags: ["Spring Boot", "Spring Security", "Data JPA", "MySQL", "AWS", "Mongodb", "Postman"],
    github: "https://github.com/scbushan05/expense-manager-api",
    link: "https://www.udemy.com/course/build-production-ready-rest-api-with-spring-boot-expense-manager-api/"
  },
  {
    title: "AI Text Detection Tool",
    description: "This project is an AI-powered tool that detects whether a given text is AI-generated or human-written, using the Gemini API for accurate predictions.",
    image: "/images/ai-detection-image.png",
    tags: ["AI", "Machine Learning", "NLP", "Gemini API", "JavaScript", "Browser Extension", "React"],
    github: "https://github.com/BhDangi/Mini_Project/tree/main/Ai_Text_Detector",
    link: ""
  },
  {
    title: "Online Food Delivery Application",
    description:
      "In this video, we will build full stack online food delivery application for a small restaurant business with admin panel that manages the food and orders.",
    image: "/images/thumbnail2.jpg",
    tags: ["Spring Boot", "React", "Bootstrap", "MongoDB", "AWS", "IntelliJ IDEA", "Full Stack"],
    github: "https://topmate.io/scbushan05/1465159",
    link: "https://youtu.be/7eZtiuhgIgc"
  },
  {
    title: "AI Text Summary Assistant Extension",
    description: "This project is an AI assistant that generates concise summaries of any text you provide. It is built as a browser extension for quick and easy access.",
    image: "/images/ai-text-summary-image.jpg",
    tags: ["AI", "Machine Learning", "NLP", "JavaScript", "Browser Extension", "React", "OpenAI API"],
    github: "https://github.com/BhDangi/SpringBoot_Project/tree/main/research-assistant",
    link: "https://drive.google.com/file/d/1hls9giyCoERD9eqch7GobDW8ie3CNEfT/view?usp=sharing"
  },
  {
    title: "Authify by Spring Security",
    description:
      "In this video, learn how we can secure the REST APIs using Spring security and JWT token that connects to the MySQL database.",
    image: "/images/auth-jwt-image.png",
    tags: ["Spring Boot", "Spring Security", "React", "Bootstrap", "MySQL", "IntelliJ IDEA"],
    github: "https://topmate.io/scbushan05/1517072",
    link: "https://youtu.be/ewGbjpFmRbw"
  },
  {
  title: "MERN Stack - Real-Time Group Chat App",
  description:
    "A full-stack real-time group chat application built with the MERN stack. It features user authentication, instant messaging with Socket.io, and a responsive modern UI for seamless communication.",
  image: "/images/chat-app-image.jpg",
  tags: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.io", "Tailwind CSS"],
  github: "https://github.com/BhDangi/Chat-Website/tree/main", // replace with your repo link
  link: "https://drive.google.com/file/d/1hls9giyCoERD9eqch7GobDW8ie3CNEfT/view?usp=sharing" // replace with your deployed demo link
}

];

const Projects = () => {
  useCustomScript();
  return (
    <section className="section projects" id="projects">
      <div className="container">
        <div className="section-title-container">
          <h2 className="section-title">My Work</h2>
          <p className="section-subtitle">
            Explore some of my recent videos, courses on youtube and Udemy
          </p>
        </div>
        <div className="projects-container">
          {projectsData.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay"></div>
                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span className="project-tag" key={i}>{tag}</span>
                  ))}
                </div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-links">
                  <a href={project.github} className="project-link" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-github"></i> View Code
                  </a>
                  <a href={project.link} className="project-link" target="_blank" rel="noopener noreferrer">
                    {project.link.includes("drive") ? "Watch Video" : "View Project"} <i className="fas fa-arrow-right"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
