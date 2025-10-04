import React from "react";
import "../App.css"; // make sure your path is correct
import useCustomScript from "../js/script";

const Loader = () => {
  useCustomScript();
  return (
    <>
      {/* Loader Animation */}
      <div className="loader-wrapper">
        <div className="loader">
          <div className="loader-text">B.D.</div>
          <div className="loader-circle"></div>
          <div className="loader-circle"></div>
          <div className="loader-circle"></div>
        </div>
      </div>

      {/* Floating Shapes */}
      <div className="floating-shape shape-1"></div>
      <div className="floating-shape shape-2"></div>
      <div className="floating-shape shape-3"></div>
    </>
  );
};

export default Loader;
