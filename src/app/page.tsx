import { GeodeBrand } from "@/components/ui/geode-brand";
import { PageLoader } from "@/components/ui/page-loader";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function Home() {
  return (
    <PageLoader>
      <main id="main-content" className="bg-black h-screen overflow-y-scroll [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <GeodeBrand />
        <div data-section="home" className="tall:sticky tall:top-0 stack:sticky stack:min-h-screen z-[1] tall:h-screen tall:overflow-hidden"><HeroSection /></div>
        <div data-section="projects" className="tall:sticky tall:top-0 stack:sticky stack:min-h-screen z-[2] tall:h-screen tall:overflow-hidden bg-black"><ProjectsSection /></div>
        <div data-section="skills" className="tall:sticky tall:top-0 stack:sticky stack:min-h-screen z-[3] tall:h-screen tall:overflow-hidden bg-black"><SkillsSection /></div>
        <div data-section="about" className="tall:sticky tall:top-0 stack:sticky stack:min-h-screen z-[4] tall:h-screen tall:overflow-hidden bg-black"><AboutSection /></div>
        <div data-section="contact" className="tall:sticky tall:top-0 stack:sticky stack:min-h-screen z-[5] tall:h-screen tall:overflow-hidden bg-black"><ContactSection /></div>
      </main>
    </PageLoader>
  );
}
