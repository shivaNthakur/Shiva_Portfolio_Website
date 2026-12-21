'use client'
import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from "motion/react";
import { Spotlight } from './ui/Spotlight';
import { usePrefersReducedMotion } from "./ui/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";
import { TextGenerateEffect } from "./ui/text-generate-effect";
import MagicButton from './ui/MagicButton';
import { FaLocationArrow } from 'react-icons/fa';
import { projects, techStackGroups } from "@/data";

const rotatingPhrases = ["LLM applications", "agentic AI", "backend systems"];

function Hero() {
  const shouldReduceMotion = usePrefersReducedMotion();
  const [activePhrase, setActivePhrase] = useState(0);
  const phraseContainerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (shouldReduceMotion) return;

    const intervalId = window.setInterval(() => {
      if (!phraseContainerRef.current?.matches(":hover")) {
        setActivePhrase((current) => (current + 1) % rotatingPhrases.length);
      }
    }, 2500);

    return () => window.clearInterval(intervalId);
  }, [shouldReduceMotion]);

  return (
    <motion.section
      className='pb-20 pt-36'
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: { opacity: 0, y: 14 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: shouldReduceMotion ? 0 : 0.4, ease: "easeOut" },
        },
      }}
    >
 {/**
       *  UI: Spotlights
       *  Link: https://ui.aceternity.com/components/spotlight
       */}
      <div className="hidden dark:block">
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="var(--spotlight-white)"
        />
        <Spotlight
          className="h-[80vh] w-[50vw] top-10 left-full"
          fill="var(--spotlight-purple)"
        />
        <Spotlight
          className="left-80 top-28 h-[80vh] w-[50vw]"
          fill="var(--spotlight-blue)"
        />
      </div>

        <div className="hidden dark:flex absolute top-0 left-0 h-screen w-full items-center justify-center bg-[var(--bg)]">
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,var(--grid-line-horizontal)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line-vertical)_1px,transparent_1px)]",
        )}
      />
      {/* Radial gradient for the container to give a faded look */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[var(--bg)] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"/>

      
    </div>
        
        <div className="flex justify-center relative my-20 z-10">
      <svg
        aria-hidden="true"
        className="hero-circuit pointer-events-none absolute left-1/2 top-1/2 z-0 h-56 w-[min(100vw,900px)] -translate-x-1/2 -translate-y-1/2"
        viewBox="0 0 1200 360"
        fill="none"
      >
        <path
          d="M24 250H250V110H430L505 185H690V80H845L925 160H1176"
          stroke="var(--accent-2)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.36"
        />
      </svg>
      <div className="relative z-10 max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center">
        
        <h2 className="hero-kicker uppercase tracking-widest text-xs text-center text-blue-100 max-w-[20rem]">
          AI / ML · BACKEND · ROBOTICS
        </h2>
        
        <TextGenerateEffect
          className="text-center text-[40px] md:text-5xl lg:text-6xl"
          words="Building AI and backend systems, from models to APIs"
          purpleFromIndex={7}
        />

        <div
          ref={phraseContainerRef}
          className="hero-rotating-copy my-2 flex min-h-20 w-full items-center justify-center md:min-h-16"
        >
          <p className="m-0 text-center text-sm md:text-lg md:tracking-wider lg:text-2xl">
            Hi! I&apos;m Shiva Jadaun, a B.Tech Electrical Engineering student at
            MNNIT Allahabad, working on{" "}
            <span className="relative inline-block font-semibold text-purple">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={rotatingPhrases[activePhrase]}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
                  className="inline-block"
                >
                  {rotatingPhrases[activePhrase]}
                </motion.span>
              </AnimatePresence>
            </span>.
          </p>
        </div>

        <MagicButton
          title="Show My Work"
          icon={<FaLocationArrow />}
          position="right"
          handleClick={() =>
            document
              .getElementById("projects")
              ?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" })
          }
        />

      </div>
    </div>

      <HeroStats />
    </motion.section>
  )
}

function HeroStats() {
  const technologiesCount = techStackGroups.reduce(
    (count, group) => count + group.items.length,
    0,
  );
  const stats = [
    { label: "Projects", value: projects.length },
    { label: "Technologies", value: technologiesCount },
  ];
  const shouldReduceMotion = usePrefersReducedMotion();

  return (
    <motion.div
      className="hero-stats mx-auto mt-8 flex w-fit items-center divide-x divide-[var(--line)] rounded-xl border border-[var(--line)] bg-[var(--surface)]/80 px-2 py-3 shadow-sm backdrop-blur-sm"
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      variants={{
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: shouldReduceMotion ? 0 : 0.35 },
        },
      }}
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex min-w-28 flex-col items-center px-5 sm:min-w-36"
        >
          <CountUp value={stat.value} />
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)] sm:text-xs">
            {stat.label}
          </span>
        </div>
      ))}
    </motion.div>
  );
}

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.8 });
  const shouldReduceMotion = usePrefersReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (shouldReduceMotion) {
      setCount(value);
      return;
    }

    const duration = 800;
    const startTime = performance.now();
    let frameId = 0;

    const updateCount = (time: number) => {
      const progress = Math.min((time - startTime) / duration, 1);
      setCount(Math.round(value * progress));
      if (progress < 1) frameId = window.requestAnimationFrame(updateCount);
    };

    frameId = window.requestAnimationFrame(updateCount);
    return () => window.cancelAnimationFrame(frameId);
  }, [isInView, shouldReduceMotion, value]);

  return (
    <span
      ref={ref}
      className="font-mono text-xl font-semibold text-[var(--ink)] sm:text-2xl"
    >
      {count}
    </span>
  );
}

export default Hero