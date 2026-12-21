"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "./use-prefers-reduced-motion";

export const PinContainer = ({
  children,
  title,
  href,
  ariaLabel,
  className,
  containerClassName,
}: {
  children: React.ReactNode;
  title?: string;
  href?: string;
  ariaLabel?: string;
  className?: string;
  containerClassName?: string;
}) => {
  const shouldReduceMotion = usePrefersReducedMotion();
  const borderRef = useRef<HTMLSpanElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [transform, setTransform] = useState(
    "rotateX(0deg) translateY(0px) scale(1)",
  );

  const onMouseEnter = () => {
    if (!shouldReduceMotion) {
      setTransform(
        "rotateX(8deg) rotateY(-2deg) translateY(-4px) scale(0.995)",
      );
    }
  };
  const onMouseLeave = () => {
    setTransform("rotateX(0deg) translateY(0px) scale(1)");
  };

  useEffect(() => {
    const border = borderRef.current;
    if (!border) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting);
    });
    observer.observe(border);

    return () => observer.disconnect();
  }, []);

  const onBlur = (event: React.FocusEvent<HTMLElement>) => {
    if (
      !(event.relatedTarget instanceof Node) ||
      !event.currentTarget.contains(event.relatedTarget)
    ) {
      onMouseLeave();
    }
  };

  const content = (
    <div
      className="project-card-perspective relative h-full w-full"
      style={{ perspective: "1000px" }}
    >
      <div
        style={{
          transform: shouldReduceMotion ? "none" : transform,
          transformStyle: "preserve-3d",
        }}
        className="light-card project-card relative z-10 flex h-full w-full flex-col items-stretch rounded-2xl border border-white/[0.1] p-4 shadow-[0_8px_16px_var(--shadow-strong)] transition duration-300"
      >
        <span
          ref={borderRef}
          aria-hidden="true"
          className="project-traveling-border"
          data-in-view={isInView}
        />
        <span aria-hidden="true" className="project-hover-glow" />
        <div className={cn("relative z-10 flex h-full w-full flex-col", className)}>
          {children}
        </div>
      </div>
      <PinPerspective title={title} />
    </div>
  );
  const containerClasses = cn(
    "group/pin relative z-0 block h-full w-full min-w-0 cursor-pointer hover:z-10 focus-within:z-10",
    containerClassName,
  );

  if (!href) {
    return (
      <div
        className={containerClasses}
        tabIndex={0}
        aria-label={title}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onFocus={onMouseEnter}
        onBlur={onBlur}
      >
        {content}
      </div>
    );
  }

  return (
    <a
      className={containerClasses}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocus={onMouseEnter}
      onBlur={onBlur}
      href={href}
      aria-label={ariaLabel}
      target="_blank"
      rel="noopener noreferrer"
    >
      {content}
    </a>
  );
};

export const PinPerspective = ({ title }: { title?: string }) => {
  const shouldReduceMotion = usePrefersReducedMotion();
  const glowAnimation = shouldReduceMotion
    ? { opacity: 0, scale: 0 }
    : { opacity: [0, 1, 0.5, 0], scale: 1, z: 0 };
  const glowInitial = shouldReduceMotion
    ? false
    : { opacity: 0, scale: 0, x: "-50%", y: "-50%" };
  const glowTransition = (delay: number) =>
    shouldReduceMotion
      ? { duration: 0 }
      : { duration: 6, repeat: Infinity, delay };

  return (
    <motion.div className="pointer-events-none absolute inset-0 z-[60] opacity-0 transition duration-500 group-hover/pin:opacity-100 group-focus-within/pin:opacity-100">
      {title && (
        <div className="absolute -top-9 inset-x-0 z-20 flex justify-center">
          <span className="pin-label relative flex max-w-[calc(100vw-2rem)] items-center rounded-full bg-[var(--pin-label-bg)] px-4 py-1 ring-1 ring-white/10">
            <span className="relative z-20 inline-block text-xs font-bold text-white">
              {title}
            </span>
            <span className="absolute -bottom-px left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-[var(--pin-highlight)]/0 via-[var(--pin-highlight)]/90 to-[var(--pin-highlight)]/0 transition-opacity duration-500" />
          </span>
        </div>
      )}

      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2">
          {[0, 2, 4].map((delay) => (
            <motion.div
              key={delay}
              initial={glowInitial}
              animate={glowAnimation}
              transition={glowTransition(delay)}
              className="absolute -left-[5.625rem] -top-[5.625rem] h-[11.25rem] w-[11.25rem] rounded-full bg-[var(--glow)] shadow-[0_8px_16px_var(--shadow-strong)]"
            />
          ))}
        </div>

        <span className="absolute left-1/2 -top-4 h-6 w-px -translate-x-1/2 bg-gradient-to-b from-transparent to-[var(--pin-glow)] blur-[2px]" />
        <span className="absolute left-1/2 -top-4 h-6 w-px -translate-x-1/2 bg-gradient-to-b from-transparent to-[var(--pin-glow)]" />
        <span className="absolute left-1/2 -top-4 h-1 w-1 -translate-x-1/2 rounded-full bg-[var(--pin-bright)] blur-[3px]" />
      </div>
    </motion.div>
  );
};
