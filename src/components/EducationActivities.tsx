"use client";

import { Bot, Circle, Cog } from "lucide-react";
import { motion } from "motion/react";

import { educationAndActivities } from "@/data";
import { revealGroupVariants, revealItemVariants } from "./ui/scroll-reveal";
import { usePrefersReducedMotion } from "./ui/use-prefers-reduced-motion";

const projectIcons = {
  cog: Cog,
  bot: Bot,
  circle: Circle,
} as const;

const EducationActivities = () => {
  const shouldReduceMotion = usePrefersReducedMotion();
  const {
    education,
    heading,
    headingAccent,
    mentoring,
    robotics,
  } = educationAndActivities;
  const headingPrefix = heading
    .slice(0, heading.length - headingAccent.length)
    .trimEnd();

  const cardClassName =
    "light-card relative flex h-full flex-col rounded-2xl border border-[var(--line)] p-5 shadow-[0_8px_24px_var(--shadow-strong)] transition duration-200 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_0_24px_var(--glow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg)] sm:p-6";

  return (
    <motion.section
      id={educationAndActivities.sectionId}
      aria-labelledby="education-activities-heading"
      className="scroll-section w-full py-20"
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={shouldReduceMotion ? undefined : revealItemVariants}
    >
      <p className="figure-label">FIG. 03 — ACTIVITIES</p>
      <h2
        id="education-activities-heading"
        className="mb-10 text-center text-4xl font-bold md:mb-12 md:text-5xl"
      >
        {headingPrefix} <span className="text-purple">{headingAccent}</span>
      </h2>

      <motion.div
        className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:gap-6"
        initial={shouldReduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={shouldReduceMotion ? undefined : revealGroupVariants}
      >
        <motion.article
          tabIndex={0}
          aria-labelledby="education-card-title"
          variants={shouldReduceMotion ? undefined : revealItemVariants}
          className={`${cardClassName} md:row-span-2`}
          style={{ background: "var(--surface)" }}
        >
          <div className="relative z-10 flex h-full flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              {education.category}
            </p>
            <h3
              id="education-card-title"
              className="text-xl font-semibold text-[var(--ink)] sm:text-2xl"
            >
              {education.title}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              {education.place}
            </p>
            <p className="mt-auto border-t border-[var(--line)] pt-4 text-sm font-medium text-[var(--ink)]">
              {education.period}
            </p>
          </div>
        </motion.article>

        <motion.article
          tabIndex={0}
          aria-labelledby="robotics-card-title"
          variants={shouldReduceMotion ? undefined : revealItemVariants}
          className={cardClassName}
          style={{ background: "var(--surface)" }}
        >
          <div className="relative z-10 flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              {robotics.category}
            </p>
            <h3
              id="robotics-card-title"
              className="text-xl font-semibold text-[var(--ink)] sm:text-2xl"
            >
              {robotics.title}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              {robotics.place}
            </p>
            <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              {robotics.shortText}
            </p>
            <p className="border-l-2 border-[var(--accent)] pl-3 text-sm leading-relaxed text-[var(--ink)] sm:text-base">
              {robotics.detail}
            </p>
          </div>
        </motion.article>

        <motion.article
          tabIndex={0}
          aria-labelledby="mentoring-card-title"
          variants={shouldReduceMotion ? undefined : revealItemVariants}
          className={cardClassName}
          style={{ background: "var(--surface)" }}
        >
          <div className="relative z-10 flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              {mentoring.category}
            </p>
            <h3
              id="mentoring-card-title"
              className="text-xl font-semibold text-[var(--ink)] sm:text-2xl"
            >
              {mentoring.title}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              {mentoring.place}
            </p>
            <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              {mentoring.shortText}
            </p>
            <ul className="flex flex-wrap gap-2">
              {mentoring.projects.map((project) => {
                const Icon = projectIcons[project.icon];

                return (
                  <li
                    key={project.name}
                    className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface-2)] px-3 py-2 text-sm text-[var(--ink)]"
                  >
                    <Icon
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[var(--accent)]"
                      strokeWidth={1.8}
                    />
                    <span>{project.name}</span>
                    {project.description && (
                      <span className="text-[var(--ink-muted)]">
                        {project.description}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.article>
      </motion.div>
    </motion.section>
  );
};

export default EducationActivities;
