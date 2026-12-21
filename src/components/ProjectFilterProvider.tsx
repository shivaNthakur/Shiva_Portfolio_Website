"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { projects } from "@/data";

type ProjectFilterContextValue = {
  activeTechnology: string | null;
  clearFilter: () => void;
  hasProjectsForTechnology: (technology: string) => boolean;
  projectMatchesTechnology: (technologyNames: string[]) => boolean;
  toggleTechnology: (technology: string) => void;
};

const ProjectFilterContext = createContext<ProjectFilterContextValue | null>(null);

const normalizeTechnology = (technology: string) =>
  technology.toLowerCase().replace(/[^a-z0-9]/g, "");

export function ProjectFilterProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeTechnology, setActiveTechnology] = useState<string | null>(null);

  const hasProjectsForTechnology = useCallback((technology: string) => {
    const normalized = normalizeTechnology(technology);
    return projects.some((project) =>
      project.techStack.some(
        (item) => normalizeTechnology(item.name) === normalized,
      ),
    );
  }, []);

  const toggleTechnology = useCallback(
    (technology: string) => {
      if (!hasProjectsForTechnology(technology)) return;

      setActiveTechnology((current) =>
        current && normalizeTechnology(current) === normalizeTechnology(technology)
          ? null
          : technology,
      );
    },
    [hasProjectsForTechnology],
  );

  const projectMatchesTechnology = useCallback(
    (technologyNames: string[]) => {
      if (!activeTechnology) return true;
      const normalized = normalizeTechnology(activeTechnology);
      return technologyNames.some(
        (technology) => normalizeTechnology(technology) === normalized,
      );
    },
    [activeTechnology],
  );

  const value = useMemo(
    () => ({
      activeTechnology,
      clearFilter: () => setActiveTechnology(null),
      hasProjectsForTechnology,
      projectMatchesTechnology,
      toggleTechnology,
    }),
    [
      activeTechnology,
      hasProjectsForTechnology,
      projectMatchesTechnology,
      toggleTechnology,
    ],
  );

  return (
    <ProjectFilterContext.Provider value={value}>
      {children}
    </ProjectFilterContext.Provider>
  );
}

export function useProjectFilter() {
  const context = useContext(ProjectFilterContext);
  if (!context) {
    throw new Error("useProjectFilter must be used within ProjectFilterProvider");
  }
  return context;
}
