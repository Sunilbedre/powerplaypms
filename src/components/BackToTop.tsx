"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronUp } from "lucide-react";
import styles from "./BackToTop.module.css";

const SCROLL_THRESHOLD = 360;

export function BackToTop() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(y > SCROLL_THRESHOLD);
      setProgress(docHeight > 0 ? Math.min(1, y / docHeight) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname?.startsWith("/admin")) return null;

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      className={`${styles.backToTop} ${visible ? styles.backToTopVisible : ""}`}
      aria-label="Back to top"
      title="Back to top"
      onClick={scrollToTop}
      style={{ "--scroll-progress": progress } as React.CSSProperties}
    >
      <span className={styles.ring} aria-hidden="true" />
      <ChevronUp size={22} strokeWidth={2.5} aria-hidden="true" />
    </button>
  );
}