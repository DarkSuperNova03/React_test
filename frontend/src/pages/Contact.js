// src/pages/Contact.js
import React from "react";

function Contact() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Contact Me</h1>
      <p style={styles.text}>You can reach me at:</p>
      <p style={styles.text}>email@example.com</p>
      <p style={styles.text}>+36 30 123 4567</p>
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
    background: "linear-gradient(135deg, #00c6ff, #0072ff)",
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
    marginBottom: "0.5rem",
  },
};

export default Contact;
