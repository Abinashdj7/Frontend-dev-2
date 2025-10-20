import React, { useEffect, useRef } from "react";
import "../styles.css";

export const Hero=() => {
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const yOffset = window.scrollY;
      if (heroRef.current) {
        heroRef.current.style.backgroundPositionY = `${yOffset * 0.5}px`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero-inner">
        <h1>Welcome to the Parallax Demo</h1>
        <p>Scroll down to see the background move at a different speed.</p>
        <a href="#contact" className="cta">Get in Touch</a>
      </div>
    </section>
  );
}
