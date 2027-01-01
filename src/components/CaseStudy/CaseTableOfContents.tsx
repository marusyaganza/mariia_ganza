"use client";

import { useEffect, useState, type MouseEvent } from "react";
import type { TocItem } from "@/content/cases/types";
import { scrollToSection } from "@/utils/scrollUtils";
import styles from "./CaseStudy.module.css";

interface CaseTableOfContentsProps {
  items: readonly TocItem[];
}

const CaseTableOfContents = ({ items }: CaseTableOfContentsProps) => {
  const [sectionInView, setSectionInView] = useState<string>(items[0]?.id);
  const [atPageEnd, setAtPageEnd] = useState(false);
  // The last section is too short to scroll up to where the observer looks,
  // so it counts as active once the page can't scroll any further
  const activeId = atPageEnd ? items[items.length - 1]?.id : sectionInView;

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setSectionInView(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    const updateAtPageEnd = () => {
      const { scrollHeight, clientHeight } = document.documentElement;
      // Scroll positions can be fractional, so allow a small difference
      setAtPageEnd(window.scrollY + clientHeight >= scrollHeight - 2);
    };

    updateAtPageEnd();
    window.addEventListener("scroll", updateAtPageEnd, { passive: true });
    window.addEventListener("resize", updateAtPageEnd);
    return () => {
      window.removeEventListener("scroll", updateAtPageEnd);
      window.removeEventListener("resize", updateAtPageEnd);
    };
  }, []);

  const handleClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    // Leave "open in a new tab" and similar clicks to the browser
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    scrollToSection(sectionId);
  };

  return (
    <nav className={styles.toc} aria-label="On this page">
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          onClick={(event) => handleClick(event, item.id)}
          aria-current={activeId === item.id ? "location" : undefined}
          className={`${styles.tocLink} ${
            activeId === item.id ? styles.tocLinkActive : ""
          }`}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
};

export default CaseTableOfContents;
