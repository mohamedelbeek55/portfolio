// Personal details shown across the site. Source: PORTFOLIO_CONTEXT.md.

export const profile = {
  name: "Mohamed Elbeek",
  fullName: "Mohamed Mahmoud Mohamed Elbeek",
  title: "Full-Stack Developer",
  /** Hero stack line: exactly these, in this order. */
  stackLine: ["React", "Next.js", "NestJS", "Node.js", "TypeScript", "PostgreSQL", "Docker"],
  valueStatement:
    "I build full-stack web apps end to end — clean, responsive interfaces on the front, secure and tested APIs behind them — and ship them to production.",
  /** About paragraph. Every claim here is stated in PORTFOLIO_CONTEXT.md. */
  about:
    "I'm a full-stack developer based in Cairo, Egypt. I graduated from Sinai University in June 2026 with a B.Sc. in Information Technology, and I've built and deployed projects across the whole stack: Angular and Next.js interfaces, NestJS and Express APIs, and PostgreSQL and MongoDB data layers, including websites for real clients.",
  location: "Cairo, Egypt",
  availability: "Open to remote and on-site roles",
  /**
   * Hero portrait: a 3:4 crop of /images/mohamed.jpeg (graduation photo).
   * When a higher-res headshot arrives, point src at it and update the size.
   */
  photo: {
    src: "/images/mohamed-portrait.jpg",
    alt: "Mohamed Elbeek in his graduation gown",
    width: 360,
    height: 480,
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
