// schema.org data for the home page. Every value comes from src/data.
import { education, profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";

const personId = `${siteUrl}/#person`;

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      alternateName: profile.fullName,
      url: siteUrl,
      image: `${siteUrl}${profile.photo.src}`,
      jobTitle: profile.title,
      description: profile.valueStatement,
      email: `mailto:${profile.links.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
      alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
      knowsAbout: [...profile.stackLine],
      sameAs: [profile.links.linkedin, profile.links.github],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: profile.name,
      inLanguage: "en",
      author: { "@id": personId },
    },
  ],
};
