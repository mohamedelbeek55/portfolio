import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { WorkSection } from "@/components/work/work-section";
import { openGraphBase, siteDescription, siteTitle } from "@/lib/site";
import { homeJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    ...openGraphBase,
    type: "website",
    title: siteTitle,
    description: siteDescription,
    url: "/",
  },
};

export default function Home() {
  return (
    <main id="main-content" className="flex-1">
      <JsonLd data={homeJsonLd} />
      <Hero />
      <WorkSection />
      <SkillsSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
