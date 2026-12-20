"use client";

import { motion } from "motion/react";
import { techStackGroups } from "@/data";

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35 },
  },
};

const TechStack = () => {
  return (
    <motion.section
      id="tech-stack"
      className="w-full py-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={sectionVariants}
    >
      <h2 className="mb-10 text-center text-4xl font-bold md:text-5xl">
        My tech <span className="text-purple">stack</span>
      </h2>

      <motion.div
        className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        variants={sectionVariants}
      >
        {techStackGroups.map((group) => (
          <motion.article
            key={group.title}
            variants={cardVariants}
            className="h-full rounded-3xl border border-white/[.1] p-6 shadow-input transition-shadow hover:shadow-xl"
            style={{
              background:
                "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
            }}
          >
            <h3 className="mb-5 text-lg font-semibold text-white md:text-xl">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <motion.span
                  key={item}
                  whileHover={{ y: -2, scale: 1.03 }}
                  transition={{ duration: 0.15 }}
                  className="max-w-full whitespace-normal break-words rounded-full border border-purple/30 bg-[#10132E] px-3 py-1.5 text-sm leading-5 text-[#C1C2D3]"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default TechStack;
