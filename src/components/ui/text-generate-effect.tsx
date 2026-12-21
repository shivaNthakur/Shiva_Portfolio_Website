"use client";
import { useEffect, useMemo } from "react";
import { motion, stagger, useAnimate } from "motion/react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "./use-prefers-reduced-motion";

export const TextGenerateEffect = ({
  words,
  className,
  purpleFromIndex = 4,
}: {
  words: string;
  className?: string;
  purpleFromIndex?: number;
}) => {
  const [scope, animate] = useAnimate();
  const wordsArray = useMemo(() => words.split(" "), [words]);
  const shouldReduceMotion = usePrefersReducedMotion();
  useEffect(() => {
    if (shouldReduceMotion) {
      animate("span", { opacity: 1 }, { duration: 0 });
      return;
    }

    animate(
      "span",
      {
        opacity: 1,
      },
      {
        duration: 2,
        delay: stagger(0.2),
      }
    );
  }, [animate, shouldReduceMotion, wordsArray]);

  const renderWords = () => {
    return (
      <motion.span ref={scope} className="block">
        {wordsArray.map((word, idx) => {
          return (
            <motion.span
              key={word + idx}
              className={` ${idx >= purpleFromIndex ? "text-purple" : "text-[var(--ink)]"
                } opacity-0`}
            >
              {word}{" "}
            </motion.span>
          );
        })}
      </motion.span>
    );
  };

  return (
    <h1
      className={cn(
        "my-4 font-bold leading-snug tracking-wide text-[var(--ink)]",
        className,
      )}
    >
      {renderWords()}
    </h1>
  );
};
