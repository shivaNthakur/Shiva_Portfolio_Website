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
      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="h-[80vh] w-[50vw] top-10 left-full"
          fill="purple"
        />
        <Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="blue" />
      </div>

        <div className="absolute top-0 left-0 flex h-screen w-full items-center justify-center bg-white dark:bg-black-100">
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to right,#e4e4e7 1px,transparent 1px),linear-gradient(to bottom,#e4e4e7 1px,transparent 1px)]",
          "dark:[background-image:linear-gradient(to right,rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(to bottom,#262626 1px,transparent 1px)]",
        )}
      />
      {/* Radial gradient for the container to give a faded look */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black-100"/>

      
    </div>
        
        <div className="flex justify-center relative my-20 z-10">
      <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center">
        
        <h2 className="uppercase tracking-widest text-xs text-center text-blue-100 max-w-[20rem]">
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