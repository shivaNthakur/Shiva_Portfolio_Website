

"use client";

import Image from "next/image";
import { FaEnvelope, FaLocationArrow } from "react-icons/fa6";
import { motion } from "motion/react";

import { contactEmail, socialMedia } from "@/data";
import MagicButton from "./ui/MagicButton";
import { revealItemVariants } from "./ui/scroll-reveal";
import { usePrefersReducedMotion } from "./ui/use-prefers-reduced-motion";

function Footer ()  {
  const shouldReduceMotion = usePrefersReducedMotion();

  return (
    <motion.footer
      className="w-full scroll-section pt-20 pb-10"
      id="contact"
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={shouldReduceMotion ? undefined : revealItemVariants}
    >
      <div
        className="dark-only-footer-grid w-full absolute left-0 -bottom-72 min-h-96"
        aria-hidden="true"
      >
        <Image
          src="/footer-grid.svg"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          unoptimized
          className="w-full h-full opacity-50 "
        />
      </div>

      <div className="footer-section flex flex-col items-center">
        <p className="figure-label">FIG. 05 — CONTACT</p>
        <h2 className="font-bold text-4xl md:text-5xl text-center lg:max-w-[45vw]">
          Let&apos;s build <span className="text-purple">something</span>{" "}
          together
        </h2>
        <p className="text-white-200 md:mt-10 my-5 text-center">
          I&apos;m open to internships and AI/ML roles. Reach out and let&apos;s
          talk.
        </p>
        {contactEmail.trim() && (
          <MagicButton
            href={`mailto:${contactEmail}`}
            title="Let's get in touch"
            icon={<FaLocationArrow />}
            position="right"
          />
        )}
      </div>
      <div className="flex mt-16 md:flex-row flex-col justify-between items-center">
        <p className="footer-copy md:text-base text-sm md:font-normal font-light">
          Copyright © {new Date().getFullYear()} SHIVA JADAUN
        </p>

        <div className="flex items-center md:gap-3 gap-6">
          {socialMedia
            .filter((info) => info.href.trim())
            .map((info) => (
              <a
                key={info.id}
                href={info.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={info.name}
                title={info.name}
                className="social-link w-10 h-10 cursor-pointer flex justify-center items-center backdrop-filter backdrop-blur-lg saturate-180 bg-opacity-75 bg-black-200 rounded-lg border border-black-300"
              >
                {info.img ? (
                  <Image
                    src={info.img}
                    alt=""
                    aria-hidden="true"
                    width={20}
                    height={20}
                    unoptimized
                    className="h-5 w-5 object-contain"
                  />
                ) : (
                  <FaEnvelope aria-hidden="true" size={20} />
                )}
              </a>
            ))}
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
