// src/pages/AboutMe.js
import React from "react";

function AboutMe() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>About Me</h1>
      <p style={styles.text}>
        Hi! I'm Attila, a React enthusiast learning new things every day.
        I love creating interactive web apps and exploring cool technologies.
      </p>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "linear-gradient(135deg, #ff7eb3, #ff758c)",
    color: "#fff",
    textAlign: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: "0 2rem",
  },
  title: {
    fontSize: "3rem",
    marginBottom: "1rem",
    textShadow: "2px 2px 5px rgba(0,0,0,0.3)",
  },
  text: {
    fontSize: "1.5rem",
    maxWidth: "600px",
  },
};

export default AboutMe;
