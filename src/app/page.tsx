import Hero from "@/components/Hero";
import Grid from "@/components/Grid";
import RecentProjects from "@/components/RecentProjects";
import { FloatingNav } from "@/components/ui/floating-navbar";
import { navItems } from "@/data";
import Approach from "@/components/Approach";
import Footer from "@/components/Footer";
import { ProjectFilterProvider } from "@/components/ProjectFilterProvider";
import ScrollControls from "@/components/ui/scroll-controls";


export default function Home() {
  return (
     <main className="relative flex justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5">
      <div className="max-w-7xl w-full">
        <FloatingNav navItems={navItems} /> 
        <Hero />
        <ProjectFilterProvider>
          <Grid />
          <RecentProjects />
        </ProjectFilterProvider>
        <Approach />
        <Footer />
      </div>
      <ScrollControls />
    </main>
  );
}
