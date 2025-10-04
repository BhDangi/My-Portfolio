import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";
import Loader from "./components/Loader";
import { useState, useEffect } from "react";
import "./js/script.js"


function App() {
  return (
    <div className="App">
      <Loader />
      <Header />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Education />
      <Achievements />
      <Contact />
      <Footer />
      <script src="/js/script.js"></script>
    </div>
  );
}

export default App;
