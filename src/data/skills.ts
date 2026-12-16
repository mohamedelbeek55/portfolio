// Skills, grouped. Source: PORTFOLIO_CONTEXT.md — list only what is real.
// Move an item from `currentlyExploring` into a group only after a shipped
// project uses it.

export interface SkillGroup {
  title: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript (ES6+)", "SQL", "C#", "C++", "Python"],
  },
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js (App Router, Server Actions)",
      "Angular",
      "Tailwind CSS",
      "shadcn/ui",
      "React Hook Form",
      "HTML5",
      "CSS3",
      "RTL / responsive design",
    ],
  },
  {
    title: "Backend",
    items: [
      "NestJS",
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Auth",
      "RBAC",
      "Clean Architecture",
      "Repository Pattern",
      "Zod",
    ],
  },
  {
    title: "Databases",
    items: [
      "PostgreSQL",
      "Supabase (Auth, Storage, RLS)",
      "MongoDB",
      "MySQL",
      "SQL Server",
      "Redis",
      "Prisma",
      "Mongoose",
    ],
  },
  {
    title: "Integrations",
    items: [
      "Stripe (PaymentIntents, Webhooks, Idempotency)",
      "Google OAuth",
      "Cloudinary",
      "Nodemailer",
      "WhatsApp",
    ],
  },
  {
    title: "DevOps & Testing",
    items: [
      "Docker",
      "Docker Compose",
      "GitHub Actions (CI)",
      "Vercel",
      "Railway",
      "Jest",
      "Supertest",
      "Swagger / OpenAPI 3",
    ],
  },
  {
    title: "Core",
    items: ["DSA", "OOP", "Design Patterns", "Git/GitHub PR workflow", "Postman"],
  },
];

/** Shown as a small single line, not in the skills grid. */
export const currentlyExploring: string[] = ["Redis caching", "RAG / LLM integration"];
