"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { motion } from "motion/react";
import TechStackList from "./TechStackList";
import TechTree from "./TechTree";
import { usePrefersReducedMotion } from "./ui/use-prefers-reduced-motion";

type TechStackView = "tree" | "list";
const viewStorageKey = "tech-stack-view";
const mobileQuery = "(max-width: 639px)";

const subscribeToViewport = (callback: () => void) => {
  const mediaQuery = window.matchMedia(mobileQuery);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
};

const getIsMobile = () => window.matchMedia(mobileQuery).matches;
const getServerIsMobile = () => false;

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const staticSectionVariants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1 },
};

const TechStack = () => {
  const shouldReduceMotion = usePrefersReducedMotion();
  const isMobile = useSyncExternalStore(
    subscribeToViewport,
    getIsMobile,
    getServerIsMobile,
  );
  const [view, setView] = useState<TechStackView>("tree");
  const hasSavedChoice = useRef(false);

  useEffect(() => {
    try {
      const savedView = window.localStorage.getItem(viewStorageKey);
      if (savedView === "tree" || savedView === "list") {
        hasSavedChoice.current = true;
        setView(savedView);
      } else {
        setView(getIsMobile() ? "list" : "tree");
      }
    } catch (error) {
      console.warn("Unable to read the saved tech stack view.", error);
      setView(getIsMobile() ? "list" : "tree");
    }
  }, []);

  useEffect(() => {
    if (!hasSavedChoice.current) setView(isMobile ? "list" : "tree");
  }, [isMobile]);

  const selectView = (nextView: TechStackView) => {
    hasSavedChoice.current = true;
    setView(nextView);
    try {
      window.localStorage.setItem(viewStorageKey, nextView);
    } catch (error) {
      console.warn("Unable to save the tech stack view.", error);
    }
  };

  return (
    <motion.section
      id="tech-stack"
      className="w-full py-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={shouldReduceMotion ? staticSectionVariants : sectionVariants}
    >
      <p className="figure-label">FIG. 02 — TECH STACK</p>
      <h2 className="mb-6 text-center text-4xl font-bold md:mb-8 md:text-5xl">
        My tech <span className="text-purple">stack</span>
      </h2>

      <div
        className="mb-8 flex flex-wrap items-center justify-center gap-2"
        role="group"
        aria-label="Tech stack layout"
      >
        {(["tree", "list"] as const).map((option) => (
          <button
            type="button"
            key={option}
            aria-pressed={view === option}
            onClick={() => selectView(option)}
            className="rounded-full border px-4 py-2 text-sm font-medium text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
            style={
              view === option
                ? {
                    borderColor: "var(--accent)",
                    backgroundColor: "var(--surface-2)",
                    color: "var(--ink)",
                  }
                : {
                    borderColor: "var(--line)",
                    backgroundColor: "var(--surface)",
                  }
            }
          >
            View as {option}
          </button>
        ))}
      </div>

      {view === "tree" ? <TechTree /> : <TechStackList />}
    </motion.section>
  );
};

export default TechStack;
