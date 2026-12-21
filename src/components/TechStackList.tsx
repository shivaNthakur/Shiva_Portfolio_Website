"use client";

import { motion } from "motion/react";
import { techStackGroups } from "@/data";
import { useProjectFilter } from "./ProjectFilterProvider";
import { usePrefersReducedMotion } from "./ui/use-prefers-reduced-motion";

const groupVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35 },
  },
};

export default function TechStackList() {
  const shouldReduceMotion = usePrefersReducedMotion();
  const {
    activeTechnology,
    hasProjectsForTechnology,
    toggleTechnology,
  } = useProjectFilter();

  return (
    <motion.div
      className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={shouldReduceMotion ? undefined : groupVariants}
    >
      {techStackGroups.map((group) => (
        <motion.article
          key={group.title}
          variants={shouldReduceMotion ? undefined : cardVariants}
          className="light-card tech-stack-card h-full rounded-3xl border border-white/[.1] p-6 shadow-input transition-shadow hover:shadow-xl"
          style={{ background: "var(--surface-gradient)" }}
        >
          <h3 className="mb-5 text-lg font-semibold text-white md:text-xl">
            {group.title}
          </h3>
          <div className="flex flex-wrap gap-2">
            {group.items.map((item) => {
              const canFilter = hasProjectsForTechnology(item);
              const isActive =
                activeTechnology?.toLowerCase() === item.toLowerCase();

              return (
                <motion.button
                  type="button"
                  key={item}
                  disabled={!canFilter}
                  aria-pressed={isActive}
                  onClick={() => toggleTechnology(item)}
                  whileHover={
                    shouldReduceMotion || !canFilter
                      ? undefined
                      : { y: -2, scale: 1.03 }
                  }
                  transition={{ duration: 0.15 }}
                  className={`tech-chip max-w-full whitespace-normal break-words rounded-full border border-purple/30 bg-[var(--surface-2)] px-3 py-1.5 text-sm leading-5 text-white-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)] ${
                    canFilter
                      ? "tech-stack-filterable cursor-pointer"
                      : "cursor-default"
                  } ${isActive ? "tech-stack-filter-active" : ""}`}
                >
                  {item}
                </motion.button>
              );
            })}
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
}
