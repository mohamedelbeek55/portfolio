// Personal details shown across the site. Source: PORTFOLIO_CONTEXT.md.

export const profile = {
  name: "Mohamed Elbeek",
  fullName: "Mohamed Mahmoud Mohamed Elbeek",
  title: "Full-Stack Developer",
  /** Hero stack line: exactly these, in this order. */
  stackLine: ["React", "Next.js", "NestJS", "Node.js", "TypeScript", "PostgreSQL", "Docker"],
  valueStatement:
    "I build full-stack web apps end to end — clean, responsive interfaces on the front, secure and tested APIs behind them — and ship them to production.",
  location: "Cairo, Egypt",
  availability: "Open to remote and on-site roles",
  photo: {
    src: "/images/mohamed.jpeg",
    alt: "Portrait of Mohamed Elbeek",
    width: 960,
    height: 1280,
  },
  cvPath: "/Mohamed_Elbeek_CV.pdf",
  links: {
    email: "mohamed.elbeek88@gmail.com",
    linkedin: "https://linkedin.com/in/mohamed-elbeek-9b81a230b",
    github: "https://github.com/mohamedelbeek55",
  },
} as const;

export const education = {
  degree: "B.Sc. Information Technology",
  school: "Sinai University",
  graduated: "June 2026",
  grade: "GPA 3.09 / 4.0 (Very Good)",
} as const;

export const training: { title: string; detail: string }[] = [
  { title: "Backend Node.js training", detail: "Express, MongoDB, JWT" },
  { title: "ITI — Advanced Front-End Development with Angular", detail: "1 month" },
];

export const spokenLanguages: { name: string; level: string }[] = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Good" },
];

/** In-page sections, in page order. Used by the header navigation. */
export const sections = [
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;
