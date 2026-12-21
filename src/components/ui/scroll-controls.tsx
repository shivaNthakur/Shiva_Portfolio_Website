"use client";

import { motion, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa6";
import { usePrefersReducedMotion } from "./use-prefers-reduced-motion";

const ScrollControls = () => {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = usePrefersReducedMotion();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const shouldShow = window.scrollY > 600;
      setShowBackToTop((current) =>
        current === shouldShow ? current : shouldShow,
      );
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="scroll-progress fixed inset-x-0 top-0 z-[6000] h-[3px] origin-left bg-[var(--accent)]"
        style={{ scaleX: scrollYProgress }}
      />
      {showBackToTop && (
          <button
            type="button"
            aria-label="Back to top"
            title="Back to top"
            onClick={scrollToTop}
            className="back-to-top fixed bottom-6 right-6 z-[6000] flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink)] shadow-lg transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
          >
            <FaArrowUp aria-hidden="true" />
          </button>
      )}
    </>
  );
};

export default ScrollControls;
