import React from "react";
import "../styles.css";

export const About=() => {
  return (
    <section className="about">
      <div className="container">
        <h2>About This Project</h2>
        <p>
          This simple demo shows how to implement a smooth parallax scrolling effect in React
          without using unsafe JavaScript. The hero section’s background moves at a different
          rate than the page content.
        </p>
        <div className="about-cards">
          <div className="card">Fast and lightweight</div>
          <div className="card">CSP safe — no eval()</div>
          <div className="card">Fully responsive</div>
        </div>
      </div>
    </section>
  );
}
