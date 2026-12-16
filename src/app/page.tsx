import { Hero } from "@/components/hero";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { WorkSection } from "@/components/work/work-section";

export default function Home() {
  return (
    <main id="main-content" className="flex-1">
      <Hero />
      <WorkSection />
      <SkillsSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
