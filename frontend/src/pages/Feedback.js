// src/pages/Feedback.js
import React from "react";

function Feedback() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Feedback</h1>
      <p style={styles.text}>
        I’d love to hear your thoughts! Send me feedback about my projects
        or website.
      </p>
      <p style={styles.text}>Feel free to use the contact page or email me directly.</p>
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
    background: "linear-gradient(135deg, #f7971e, #ffd200)",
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

export default Feedback;
