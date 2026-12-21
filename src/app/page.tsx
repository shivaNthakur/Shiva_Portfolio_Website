import Hero from "@/components/Hero";
import Grid from "@/components/Grid";
import RecentProjects from "@/components/RecentProjects";
import { FloatingNav } from "@/components/ui/floating-navbar";
import { navItems } from "@/data";
import Approach from "@/components/Approach";
import EducationActivities from "@/components/EducationActivities";
import Footer from "@/components/Footer";
import { ProjectFilterProvider } from "@/components/ProjectFilterProvider";
import ScrollControls from "@/components/ui/scroll-controls";
import { socialMedia } from "@/data";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shiva Jadaun",
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Motilal Nehru National Institute of Technology Allahabad",
  },
  sameAs: socialMedia
    .filter((profile) => profile.name === "GitHub" || profile.name === "LinkedIn")
    .map((profile) => profile.href),
};

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[6001] rounded-md bg-[var(--surface)] px-4 py-3 text-[var(--ink)] focus:not-sr-only focus:fixed focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--bg)]"
      >
        Skip to content
      </a>
      <header>
        <nav aria-label="Primary navigation">
          <FloatingNav navItems={navItems} />
        </nav>
      </header>
      <main
        id="main-content"
        tabIndex={-1}
        className="relative flex justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5"
      >
        <div className="max-w-7xl w-full">
          <Hero />
          <ProjectFilterProvider>
            <Grid />
            <RecentProjects />
          </ProjectFilterProvider>
          <EducationActivities />
          <Approach />
        </div>
        <ScrollControls />
      </main>
      <div className="relative w-full overflow-hidden">
        <div className="max-w-7xl w-full mx-auto sm:px-10 px-5">
          <Footer />
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
