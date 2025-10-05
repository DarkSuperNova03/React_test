// src/pages/Physics.js
import React from "react";

function Physics() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Physics Adventures</h1>
      <p style={styles.text}>
        Dive into the world of physics. Learn about motion, energy, and the
        laws that govern the universe.
      </p>
      <p style={styles.text}>Interactive examples and fun facts included!</p>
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
    background: "linear-gradient(135deg, #f85032, #e73827)",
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

export default Physics;
