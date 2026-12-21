'use client'
import React from 'react';
import { Spotlight } from './ui/Spotlight';
import { cn } from "@/lib/utils";
import { TextGenerateEffect } from "./ui/text-generate-effect";
import MagicButton from './ui/MagicButton';
import { FaLocationArrow } from 'react-icons/fa';


function Hero() {
  return (
    <div className='pb-20 pt-36'>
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

        <p className="text-center md:tracking-wider mb-4 text-sm md:text-lg lg:text-2xl">
          Hi! I&apos;m Shiva Jadaun, a B.Tech Electrical Engineering student at
          MNNIT Allahabad, working on LLM applications, agentic AI and backend
          systems.
        </p>

        <a href="#projects">
          <MagicButton 
            title="Show My Work"
            icon={<FaLocationArrow />}
            position="right"
          />
        </a>

      </div>
    </div>

    </div>
  )
}

export default Hero