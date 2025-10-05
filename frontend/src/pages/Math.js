// src/pages/Math.js
import React from "react";

function Math() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Math Fun!</h1>
      <p style={styles.text}>
        Explore interesting math problems, formulas, and interactive examples.
      </p>
      <p style={styles.text}>
        From algebra to calculus, let's make math enjoyable!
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
    background: "linear-gradient(135deg, #43e97b, #38f9d7)",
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

export default Math;
