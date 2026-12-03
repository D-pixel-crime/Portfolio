import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { ProjectsPreview } from "@/components/sections/ProjectsPreview";
import { Achievements } from "@/components/sections/Achievements";
import { TechnicalWriting } from "@/components/sections/TechnicalWriting";
import { ContactFooter } from "@/components/sections/ContactFooter";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Education />
        <Experience />
        <ProjectsPreview />
        <TechnicalWriting />
        <Achievements />
      </main>
      <ContactFooter />
    </>
  );
}
