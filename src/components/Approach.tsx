'use client';
import React from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";

import { revealGroupVariants, revealItemVariants } from "./ui/scroll-reveal";
import { usePrefersReducedMotion } from "./ui/use-prefers-reduced-motion";

const CanvasRevealEffect = dynamic(
  () => import("./ui/canvas-reveal-effect").then((module) => module.CanvasRevealEffect),
  { ssr: false },
);

const readRgbToken = (token: string, fallback: number[]) => {
  if (typeof document === "undefined") return fallback;

  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(token)
    .trim();
  const colors = value.split(",").map(Number);
  return colors.length === 3 && colors.every(Number.isFinite) ? colors : fallback;
};

function Approach () {
  const shouldReduceMotion = usePrefersReducedMotion();
  const phaseOneColor = readRgbToken("--phase-one-dot", [0, 255, 255]);
  const phaseTwoColors = [
    readRgbToken("--phase-two-dot-one", [255, 166, 158]),
    readRgbToken("--phase-two-dot-two", [221, 255, 247]),
  ];
  const phaseThreeColor = readRgbToken("--phase-three-dot", [125, 211, 252]);

  return (
    <motion.section
      className="w-full scroll-section py-20"
      id="approach"
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={shouldReduceMotion ? undefined : revealItemVariants}
    >
      <p className="figure-label">FIG. 03 — HOW I BUILD</p>
      <h1 className="font-bold text-4xl md:text-5xl text-center">
        How I <span className="text-purple">build</span>
      </h1>
      <motion.div
        className="my-20 flex w-full flex-col items-center justify-center gap-4 lg:flex-row"
        initial={shouldReduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={shouldReduceMotion ? undefined : revealGroupVariants}
      >
        {/* add des prop */}
        <Card
          title="Understand & design"
          icon={<AceternityIcon order="Phase 1" />}
          des="I start by understanding the problem and sketching the architecture before writing code."
        >
          <CanvasRevealEffect
            animationSpeed={5.1}
            // add these classed for the border rounded overflowing -> rounded-3xl overflow-hidden
            containerClassName="bg-emerald-900 rounded-3xl overflow-hidden"
            colors={[phaseOneColor]}
          />
        </Card>
        <Card
          title="Build & iterate"
          icon={<AceternityIcon order="Phase 2" />}
          des="I build in small working pieces, test each one, and fix failures before adding more."
        >
          <CanvasRevealEffect
            animationSpeed={3}
            // change bg-black to bg-pink-900
            containerClassName="bg-pink-900 rounded-3xl overflow-hidden"
            colors={phaseTwoColors}
            dotSize={2}
          />
          {/* Radial gradient for the cute fade */}
          {/* remove this one */}
          {/* <div className="absolute inset-0 [mask-image:radial-gradient(400px_at_center,white,transparent)] bg-black/50 dark:bg-black/90" /> */}
        </Card>
        <Card
          title="Evaluate & document"
          icon={<AceternityIcon order="Phase 3" />}
          des="I measure results, write clear READMEs, and make projects easy to run."
        >
          <CanvasRevealEffect
            animationSpeed={3}
            containerClassName="bg-sky-600 rounded-3xl overflow-hidden"
            colors={[phaseThreeColor]}
          />
        </Card>
      </motion.div>
    </motion.section>
  );
};



const Card = ({
  title,
  icon,
  children,
  // add this one for the desc
  des,
}: {
  title: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
  des: string;
}) => {
  const [hovered, setHovered] = React.useState(false);
  const shouldReduceMotion = usePrefersReducedMotion();
  return (
    <motion.div
      variants={shouldReduceMotion ? undefined : revealItemVariants}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      tabIndex={0}
      role="group"
      aria-label={title}
      // change h-[30rem] to h-[35rem], add rounded-3xl
      className="light-card approach-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg)] border border-[var(--line-strong)] group/canvas-card flex items-center justify-center
       max-w-sm w-full mx-auto p-4 relative lg:h-[35rem] rounded-3xl "
      style={{
        background: "var(--surface)",
      }}
    >
      {/* change to h-10 w-10 , add opacity-30  */}
      <Icon className="approach-corner-mark absolute h-10 w-10 -top-3 -left-3 text-[var(--ink)] opacity-30" />
      <Icon className="approach-corner-mark absolute h-10 w-10 -bottom-3 -left-3 text-[var(--ink)] opacity-30" />
      <Icon className="approach-corner-mark absolute h-10 w-10 -top-3 -right-3 text-[var(--ink)] opacity-30" />
      <Icon className="approach-corner-mark absolute h-10 w-10 -bottom-3 -right-3 text-[var(--ink)] opacity-30" />

      <AnimatePresence>
        {hovered && !shouldReduceMotion && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full w-full absolute inset-0"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="approach-content relative z-20 px-10">
        <div
          // add this for making it center
          // absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]
          className="approach-phase text-center group-hover/canvas-card:-translate-y-4 group-focus-within/canvas-card:-translate-y-4 absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]
        group-hover/canvas-card:opacity-0 transition duration-200 min-w-40 mx-auto flex items-center justify-center"
        >
          {icon}
        </div>
        <h2
          // change text-3xl, add text-center
          className="approach-title text-[var(--ink)] text-center text-3xl opacity-0 group-hover/canvas-card:opacity-100 group-focus-within/canvas-card:opacity-100
         relative z-10 mt-4 font-bold
         group-hover/canvas-card:-translate-y-2 group-focus-within/canvas-card:-translate-y-2 transition duration-200"
        >
          {title}
        </h2>
        {/* add this one for the description */}
        <p
          className="approach-description text-sm opacity-0 group-hover/canvas-card:opacity-100 group-focus-within/canvas-card:opacity-100
         relative z-10 mt-4 text-center text-[var(--blue-muted)]
         group-hover/canvas-card:-translate-y-2 group-focus-within/canvas-card:-translate-y-2 transition duration-200"
        >
          {des}
        </p>
      </div>
    </motion.div>
  );
};
// add order prop for the Phase number change
const AceternityIcon = ({ order }: { order: string }) => {
  return (
    <div>
      {/* this btn is from https://ui.aceternity.com/components/tailwindcss-buttons border magic */}
      {/* change rounded-lg, text-purple px-5 py-2 */}
      {/* remove focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50 cuz we don't need to focus */}
      {/* remove text-sm font-medium h-12 , add font-bold text-2xl */}
      <span className="approach-phase-button relative inline-flex overflow-hidden rounded-full p-[1px] ">
        <span
          className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[var(--accent-ring)]"
        />
        <span
          className="inline-flex h-full w-full cursor-pointer items-center 
        justify-center rounded-full bg-slate-950 px-5 py-2 text-purple backdrop-blur-3xl font-bold text-2xl"
        >
          {order}
        </span>
      </span>
    </div>
    // remove the svg and add the button
    // <svg
    //   width="66"
    //   height="65"
    //   viewBox="0 0 66 65"
    //   fill="none"
    //   xmlns="http://www.w3.org/2000/svg"
    //   className="h-10 w-10 text-black dark:text-white group-hover/canvas-card:text-white "
    // >
    //   <path
    //     d="M8 8.05571C8 8.05571 54.9009 18.1782 57.8687 30.062C60.8365 41.9458 9.05432 57.4696 9.05432 57.4696"
    //     stroke="currentColor"
    //     strokeWidth="15"
    //     strokeMiterlimit="3.86874"
    //     strokeLinecap="round"
    //     style={{ mixBlendMode: "darken" }}
    //   />
    // </svg>
  );
};

export const Icon = ({
  className,
  ...rest
}: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className={className}
      {...rest}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </svg>
  );
};


export default Approach;