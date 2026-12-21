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
      <motion.div ref={scope}>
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
      </motion.div>
    );
  };

  return (
    <div className={cn("font-bold", className)}>
      {/* mt-4 to my-4 */}
      <div className="my-4">
        {/* remove  text-2xl from the original */}
        <div className="text-[var(--ink)] leading-snug tracking-wide">
          {renderWords()}
        </div>
      </div>
    </div>
  );
};
