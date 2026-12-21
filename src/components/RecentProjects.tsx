"use client";

import Image from "next/image";
import { FaLocationArrow } from "react-icons/fa6";
import { motion } from "motion/react";

import { projects } from "@/data";
import { PinContainer } from "./ui/3d-pin";
import { useProjectFilter } from "./ProjectFilterProvider";
import { revealGroupVariants, revealItemVariants } from "./ui/scroll-reveal";
import { usePrefersReducedMotion } from "./ui/use-prefers-reduced-motion";

const RecentProjects = () => {
  const shouldReduceMotion = usePrefersReducedMotion();
  const {
    activeTechnology,
    clearFilter,
    projectMatchesTechnology,
  } = useProjectFilter();

  return (
    <motion.section
      className="scroll-section px-0 pb-24 pt-20"
      id="projects"
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={shouldReduceMotion ? undefined : revealItemVariants}
    >
      <p className="figure-label">FIG. 01 — PROJECTS</p>
      <h2 className="font-bold text-4xl md:text-5xl text-center">
        My <span className="text-purple">projects</span>
      </h2>
      {activeTechnology && (
        <div
          className="project-filter-status relative z-[100] mx-auto mt-5 flex w-fit max-w-full flex-wrap items-center justify-center gap-3 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--ink-muted)]"
          role="status"
          aria-live="polite"
        >
          <span>Showing projects using: {activeTechnology}</span>
          <button
            type="button"
            className="font-semibold text-[var(--accent)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            onClick={clearFilter}
          >
            Clear filter
          </button>
        </div>
      )}
      <motion.div
        className="mt-10 grid grid-cols-1 items-stretch gap-12 p-4 md:grid-cols-2"
        initial={shouldReduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={shouldReduceMotion ? undefined : revealGroupVariants}
      >
        {projects.map((item) => (
          <motion.div
            variants={shouldReduceMotion ? undefined : revealItemVariants}
            className="project-reveal-card flex w-full min-w-0"
            key={item.id}
          >
            <PinContainer
              title={item.title}
              href={item.link}
              ariaLabel={item.link ? `View ${item.title} on GitHub` : undefined}
              containerClassName={`project-card-shell h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg)] ${
                activeTechnology
                  ? projectMatchesTechnology(
                      item.techStack.map((technology) => technology.name),
                    )
                    ? "project-filter-match"
                    : "project-filter-dimmed"
                  : ""
              }`}
            >
              <div className="flex h-full flex-col">
                <div className="project-screen relative mb-5 aspect-video w-full overflow-hidden">
                  <Image
                    src={item.img}
                    alt={`${item.title} project preview`}
                    fill
                    unoptimized
                    sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1279px) calc(50vw - 4rem), 36rem"
                    priority={item.id === 1}
                    className={`project-preview z-10 p-3 ${
                      item.img.endsWith(".svg")
                        ? "object-cover"
                        : "object-contain"
                    }`}
                  />
                </div>

                <div className="flex items-start gap-2">
                  <h3 className="min-w-0 line-clamp-2 text-base font-bold md:text-xl lg:text-2xl">
                    {item.title}
                  </h3>
                  {item.status && (
                    <span className="project-status shrink-0 rounded-full border border-purple/40 px-2 py-1 text-[10px] text-purple">
                      {item.status}
                    </span>
                  )}
                </div>

                <p
                  className="line-clamp-2 text-sm font-light lg:text-base lg:font-normal"
                  style={{
                    color: "var(--ink-muted)",
                    margin: "0.75rem 0",
                  }}
                >
                  {item.des}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  {item.techStack.map((technology) =>
                    technology.icon ? (
                      <span
                        key={technology.name}
                        title={technology.name}
                        className="tech-chip tech-icon-frame flex h-7 w-7 items-center justify-center rounded-full border border-white/[.2] bg-black p-1.5"
                      >
                        <Image
                          src={technology.icon}
                          alt={technology.name}
                          width={16}
                          height={16}
                          unoptimized
                          className="object-contain"
                        />
                      </span>
                    ) : (
                      <span
                        key={technology.name}
                        className="tech-chip rounded-md border border-white/[.2] px-2 py-1 text-[10px] leading-4 text-white/80"
                      >
                        {technology.name}
                      </span>
                    ),
                  )}
                </div>

                {item.link && (
                  <div className="mt-auto flex items-center justify-end pt-4">
                    <p className="tech-caption flex items-center text-sm text-purple">
                      View on GitHub
                      <FaLocationArrow className="ms-3 text-[var(--accent)]" />
                    </p>
                  </div>
                )}
              </div>
            </PinContainer>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default RecentProjects;
