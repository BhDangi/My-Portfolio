import { useEffect } from "react";

const useCustomScript = () => {
  useEffect(() => {
    // Loading Animation
    const loaderTimeout = setTimeout(() => {
      const loader = document.querySelector(".loader-wrapper");
      if (loader) {
        loader.style.opacity = "0";
        setTimeout(() => {
          loader.style.display = "none";
        }, 500);
      }
    }, 2000);

    // Scrolled Header
    const handleScroll = () => {
      const header = document.querySelector(".header");
      if (header) {
        if (window.scrollY > 100) {
          header.classList.add("scrolled");
        } else {
          header.classList.remove("scrolled");
        }
      }
    };
    window.addEventListener("scroll", handleScroll);

    // Intersection Observer for projects
    const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };

    const observeElements = (selector) => {
      const elements = document.querySelectorAll(selector);
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add("animated");
            }, index * 200);
          }
        });
      }, observerOptions);

      elements.forEach((el) => observer.observe(el));
    };

    observeElements(".project-card");
    observeElements(".achievement-card");

    // Timeline observer
    const timelineElements = document.querySelectorAll(".timeline-content");
    const timelineObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("animated");
      });
    }, observerOptions);

    timelineElements.forEach((el) => timelineObserver.observe(el));

    // Smooth scroll
    const anchors = document.querySelectorAll('a[href^="#"]');
    const handleAnchorClick = (e) => {
      e.preventDefault();
      const target = document.querySelector(e.currentTarget.getAttribute("href"));
      if (!target) return;
      window.scrollTo({ top: target.offsetTop - 100, behavior: "smooth" });
    };
    anchors.forEach((a) => a.addEventListener("click", handleAnchorClick));

    // Cleanup on unmount
    return () => {
      clearTimeout(loaderTimeout);
      window.removeEventListener("scroll", handleScroll);
      anchors.forEach((a) => a.removeEventListener("click", handleAnchorClick));
    };
  }, []);
};

export default useCustomScript;
