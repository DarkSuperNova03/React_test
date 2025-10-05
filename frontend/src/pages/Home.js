// src/pages/Home.js
import React from "react";

function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to My Awesome Site!</h1>
      <p style={styles.subtitle}>
        Explore Math, Physics, Feedback, and more.
      </p>
      <div style={styles.buttons}>
        <a href="/about" style={styles.button}>About Me</a>
        <a href="/contact" style={styles.button}>Contact</a>
        <a href="/feedback" style={styles.button}>Feedback</a> {/* Hozzáadva */}
        <a href="/math" style={styles.button}>Math</a>
        <a href="/physics" style={styles.button}>Physics</a>
      </div>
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
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "#fff",
    textAlign: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  title: {
    fontSize: "3rem",
    marginBottom: "1rem",
    textShadow: "2px 2px 5px rgba(0,0,0,0.3)",
  },
  subtitle: {
    fontSize: "1.5rem",
    marginBottom: "2rem",
  },
  buttons: {
    display: "flex",
    gap: "1rem",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  button: {
    padding: "0.8rem 1.5rem",
    backgroundColor: "#fff",
    color: "#764ba2",
    textDecoration: "none",
    fontWeight: "bold",
    borderRadius: "8px",
    boxShadow: "0px 4px 6px rgba(0,0,0,0.2)",
    transition: "all 0.3s ease",
  },
};

export default Home;
