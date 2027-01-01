"use client";

import { useCallback } from "react";
import { useAudio } from "../../hooks/useAudio";
import { scrollToSection } from "../../utils/scrollUtils";
import styles from "./Hero.module.css";

const Hero = () => {
  const { play: playTypewriter } = useAudio("/sound/typewriter.mp3", {
    volume: 0.3,
  });

  const handleScrollToSection = useCallback(
    (sectionId: string) => {
      scrollToSection(sectionId, playTypewriter);
    },
    [playTypewriter],
  );

  return (
    <section id="home" className={styles.hero}>
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <span className={styles.caseNumber}>CASE FILE: 2026-001</span>
            <h1>
              I&apos;m{" "}
              <span className={styles.highlightName}>Mariia Ganza</span>
            </h1>
            <h2 className={styles.roleTitle}>
              Backend-leaning Full-stack Engineer
            </h2>
            <p className={styles.subtitle}>
              Python · FastAPI · PostgreSQL · TypeScript · React
            </p>
            <p>
              I build web applications and trace problems across the browser,
              API, and database. My current focus is Python backend development,
              building on eight years of professional React/TypeScript work
              and independent full-stack projects, including Language Power, a
              spaced-repetition language-learning app.
            </p>
            <section className={styles.buttons}>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollToSection("projects");
                }}
                className={styles.ctaButton}
              >
                View case studies
              </a>
              <a
                href="/Mariia_Ganza_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.cvLink}
              >
                Download CV
              </a>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
