'use client'
import Image from "next/image";
import { useState } from "react";
import { IoCopyOutline } from "react-icons/io5";
import { motion } from "motion/react";

import { cn } from "@/lib/utils";
import { revealGroupVariants, revealItemVariants } from "./scroll-reveal";

import { BackgroundGradientAnimation } from "./background-gradient-animation";
 import GridGlobe from "./GridGlobe";
import MagicButton from "./MagicButton";
import { usePrefersReducedMotion } from "./use-prefers-reduced-motion";



export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  const shouldReduceMotion = usePrefersReducedMotion();
  return (
    <motion.div
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={shouldReduceMotion ? undefined : revealGroupVariants}
      className={cn(
        "grid grid-cols-1 md:grid-cols-6 lg:grid-cols-5 md:grid-row-7 gap-4 lg:gap-8 mx-auto",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export const BentoGridItem = ({
  className,
  id,
  title,
  description,
  img,
  imgClassName,
  titleClassName,
  spareImg,
}: {
  className?: string;
  id: number;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  img?: string;
  imgClassName?: string;
  titleClassName?: string;
  spareImg?: string;
}) => {
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = usePrefersReducedMotion();
  const isCogniGuardCard = id === 1;
  const isRobotCard = id === 4;

  const handleCopy = () => {
    const text = "shjadoniva@gmail.com";
    navigator.clipboard.writeText(text);
    setCopied(true);
  };

  return (
    <motion.div
      variants={shouldReduceMotion ? undefined : revealItemVariants}
      className={cn(
        "light-card bento-card row-span-1 relative overflow-hidden rounded-3xl border border-white/[0.1] group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none justify-between flex flex-col space-y-4",
        isCogniGuardCard &&
          "min-h-[26rem] sm:min-h-[28rem] md:min-h-[30rem] lg:min-h-[60vh]",
        isRobotCard && "robot-bento-card",
        className
      )}
      style={{
        background: "var(--surface)",
      }}
    >
      {isRobotCard && (
        <div className="robot-bento-background" aria-hidden="true">
          <Image
            src="/robot-bg.webp"
            alt=""
            aria-hidden="true"
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
            loading="lazy"
            className="robot-bento-image"
          />
          <div className="robot-bento-overlay" />
        </div>
      )}
      <div
        className={cn(
          "h-full",
          id === 6 && "flex justify-center",
          isCogniGuardCard && "flex min-h-0 flex-1 flex-col",
          isRobotCard && "relative z-10",
        )}
      >
        {img &&
          (isCogniGuardCard ? (
            <div className="relative flex-1 min-h-0 px-4 pt-4 sm:px-6 sm:pt-6">
              <Image
                src={img}
                alt="CogniGuard diagram"
                width={2560}
                height={1440}
                sizes="(max-width: 1023px) 100vw, 66vw"
                unoptimized
                priority
                className="h-full w-full object-contain object-center"
              />
            </div>
          ) : (
            <div className="absolute h-full w-full">
              <Image
                src={img}
                alt=""
                aria-hidden="true"
                fill
                sizes="100vw"
                unoptimized
                className={cn(imgClassName, "object-cover object-center")}
              />
            </div>
          ))}
        <div
          className={`absolute right-0 -bottom-5 ${id === 5 && "w-full opacity-80"
            } `}
          aria-hidden="true"
        >
          {spareImg && (
            <Image
              src={spareImg}
              alt=""
              width={208}
              height={96}
              unoptimized
              className="object-cover object-center w-full h-full"
            />
          )}
        </div>
        {id === 6 && (
          <BackgroundGradientAnimation containerClassName="bento-gradient">
            <div className="absolute z-50 inset-0 flex items-center justify-center text-white font-bold px-4 pointer-events-none text-3xl text-center md:text-4xl lg:text-7xl"></div>
          </BackgroundGradientAnimation>
        )}

        {id === 2 && <GridGlobe />}

        <div
          className={cn(
            titleClassName,
            isCogniGuardCard
              ? "relative z-10 mt-auto flex shrink-0 flex-col px-5 pb-6 pt-4 sm:px-6 lg:px-10 lg:pb-8"
              : "group-hover/bento:translate-x-2 transition duration-200 relative md:h-full min-h-40 flex flex-col px-5 p-5 lg:p-10"
          )}
        >
          {(description || !isCogniGuardCard) && (
            <div className="font-sans font-extralight md:max-w-32 md:text-xs lg:text-base text-sm text-white-200 z-10">
              {description}
            </div>
          )}
          <h3 className={cn(
            "font-sans text-lg lg:text-3xl max-w-96 font-bold z-10",
            isCogniGuardCard && "max-w-full",
          )}>
            {title}
          </h3>

          {id === 6 && (
            <div className="mt-5 relative">
              <MagicButton
                title={copied ? "Email is Copied!" : "Copy my email address"}
                icon={<IoCopyOutline />}
                position="left"
                handleClick={handleCopy}
                otherClasses="!bg-[var(--surface-button)]"
                variant="secondary"
              />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
