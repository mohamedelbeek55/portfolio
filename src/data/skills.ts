// Skills, grouped. Source: PORTFOLIO_CONTEXT.md — list only what is real.
// Array order is display order: the three layer groups come first.
// Move an item from `currentlyExploring` into a group only after a shipped
// project uses it.

export interface SkillGroup {
  title: string;
  items: string[];
  /** Ties the group to a layer of the "Front to Back" strip (same marker). */
  layer?: "interface" | "api" | "data";
}

export const skillGroups: SkillGroup[] = [
  {
    layer: "interface",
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
    layer: "api",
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
    layer: "data",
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
    title: "Languages",
    items: ["TypeScript", "JavaScript (ES6+)", "SQL", "C#", "C++", "Python"],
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
