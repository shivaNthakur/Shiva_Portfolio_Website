"use client";
import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import { cn } from "@/lib/utils";
import ThemeToggle from "./theme-toggle";
import { usePrefersReducedMotion } from "./use-prefers-reduced-motion";

const istClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: React.ReactNode;
  }[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(true);
  const [time, setTime] = useState("");
  const shouldReduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    const updateTime = () => setTime(istClock.format(new Date()));
    updateTime();
    const intervalId = window.setInterval(updateTime, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") {
      const direction = current - (scrollYProgress.getPrevious() ?? current);
      if (scrollYProgress.get() < 0.05) {
        setVisible(true);
      } else {
        setVisible(direction < 0);
      }
    }
  });

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 1, y: -100 }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
        className={cn(
          "floating-navbar flex max-w-fit fixed top-10 inset-x-0 mx-auto border rounded-full shadow-[var(--nav-shadow)] z-[5000] px-6 sm:px-10 py-4 sm:py-5 items-center justify-center space-x-4 border-[var(--line-strong)] bg-black-100",
          className
        )}
      >
        {navItems.map((navItem, idx) => (
          <a
            key={`link=${idx}`}
            href={navItem.link}
            className={cn(
              "nav-link relative rounded-sm dark:text-neutral-50 items-center flex space-x-1 text-neutral-600 dark:hover:text-neutral-300 hover:text-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]"
            )}
          >
            <span className="block sm:hidden">{navItem.icon}</span>
            <span className="text-sm !cursor-pointer">{navItem.name}</span>
          </a>
        ))}
        <div className="nav-status-group hidden items-center gap-2 md:flex">
          <div className="nav-status-pill flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface-2)] px-3 py-2 text-xs text-[var(--ink)]">
            <motion.span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[var(--accent-3)]"
              animate={
                shouldReduceMotion
                  ? undefined
                  : { scale: [1, 1.25, 1], opacity: [1, 0.65, 1] }
              }
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span>Open to internships and AI/ML opportunities</span>
          </div>
          <span
            className="nav-clock whitespace-nowrap font-mono text-xs text-[var(--ink-muted)]"
            aria-label={time ? `${time} IST` : undefined}
          >
            {time ? `${time} IST` : null}
          </span>
        </div>
        <ThemeToggle />
      </motion.div>
    </AnimatePresence>
  );
};
