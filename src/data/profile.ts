// Personal details shown across the site. Source: PORTFOLIO_CONTEXT.md.
// Phase 3 extends this file (education, location line, etc.).

export const profile = {
  name: "Mohamed Elbeek",
  title: "Full-Stack Developer",
  cvPath: "/Mohamed_Elbeek_CV.pdf",
  links: {
    email: "mohamed.elbeek88@gmail.com",
    linkedin: "https://linkedin.com/in/mohamed-elbeek-9b81a230b",
    github: "https://github.com/mohamedelbeek55",
  },
} as const;

/** In-page sections, in page order. Used by the header navigation. */
export const sections = [
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;
