"use client";

import Image from "next/image";
import { FaLocationArrow } from "react-icons/fa6";

import { projects } from "@/data";
import { PinContainer } from "./ui/3d-pin";

const RecentProjects = () => {
  return (
    <div className="py-20" id="projects">
      <p className="figure-label">FIG. 01 — PROJECTS</p>
      <h1 className="font-bold text-4xl md:text-5xl text-center">
        My <span className="text-purple">projects</span>
      </h1>
      <div className="flex flex-wrap items-center justify-center p-4 gap-x-24 gap-y-8 mt-10">
        {projects.map((item) => (
          <div
            className="lg:min-h-[32.5rem] h-[25rem] flex items-center justify-center sm:w-96 w-[80vw]"
            key={item.id}
          >
            <PinContainer
              title={item.title}
              href={item.link}
              containerClassName="w-full project-card-shell"
            >
              <div className="relative flex w-full items-center justify-center overflow-hidden h-[20vh] lg:h-[30vh] mb-10">
                <div
                  className="project-screen absolute inset-0 overflow-hidden lg:rounded-3xl"
                  style={{ backgroundColor: "var(--surface-panel)" }}
                >
                  <Image
                    src="/bg.png"
                    alt=""
                    fill
                    unoptimized
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
                <Image
                  src={item.img}
                  alt={`${item.title} project preview`}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 80vw, 24rem"
                  className="project-preview z-10 object-contain p-2"
                />
              </div>

              <div className="flex items-start gap-2">
                <h2 className="min-w-0 font-bold lg:text-2xl md:text-xl text-base line-clamp-2">
                  {item.title}
                </h2>
                {item.status && (
                  <span className="project-status shrink-0 rounded-full border border-purple/40 px-2 py-1 text-[10px] text-purple">
                    {item.status}
                  </span>
                )}
              </div>

              <p
                className="lg:text-base lg:font-normal font-light text-sm line-clamp-2"
                style={{
                  color: "var(--ink-muted)",
                  margin: "1vh 0",
                }}
              >
                {item.des}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                {item.techStack.map((technology) =>
                  technology.icon ? (
                    <span
                      key={technology.name}
                      title={technology.name}
                      className="tech-chip tech-icon-frame flex h-7 w-7 items-center justify-center rounded-full border border-white/[.2] bg-black p-1.5"
                    >
                      <Image
                        src={technology.icon}
                        alt={technology.name}
                        width={16}
                        height={16}
                        unoptimized
                        className="object-contain"
                      />
                    </span>
                  ) : (
                    <span
                      key={technology.name}
                      className="tech-chip rounded-md border border-white/[.2] px-2 py-1 text-[10px] leading-4 text-white/80"
                    >
                      {technology.name}
                    </span>
                  ),
                )}
              </div>

              {item.link && (
                <div className="mt-4 flex items-center justify-end">
                  <p className="tech-caption flex items-center text-sm text-purple">
                    View on GitHub
                    <FaLocationArrow className="ms-3 text-[var(--accent)]" />
                  </p>
                </div>
              )}
            </PinContainer>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentProjects;
