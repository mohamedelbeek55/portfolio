// ============================================================================
// Projects — the single source for every project on the site.
//
// To add a project: append one object to `projects`. Array order is display
// order. Nothing else needs to change: cards, case-study pages
// (/projects/[slug]) and the sitemap all read from this file.
//
// Every fact here comes from PORTFOLIO_CONTEXT.md. Do not add numbers,
// outcomes or technologies that are not in that file.
// ============================================================================

export type ProjectTier =
  /** Main case studies, large cards. */
  | "featured"
  /** Work done for a real client, medium cards. */
  | "client"
  /** Older or smaller work, a compact row; no case-study page. */
  | "archive";

export type LinkKind = "live" | "repo" | "repo-frontend" | "repo-backend" | "api-docs";

export interface ProjectLink {
  kind: LinkKind;
  href: string;
  /** Overrides the default label for this kind (see `linkLabels`). */
  label?: string;
}

/**
 * The "Front to Back" strip. One row per layer, listing only what Mohamed
 * built at that layer. Leave a layer out entirely if it was not his work.
 */
export interface ProjectLayers {
  interface?: string[];
  api?: string[];
  data?: string[];
}

export interface KeyDecision {
  title: string;
  detail: string;
}

export interface ProjectImage {
  /** Path under /public, e.g. "/projects/ecommerce/checkout.png". */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  /** URL segment for /projects/[slug]; must be unique. */
  slug: string;
  title: string;
  /** One line under the title on cards. */
  tagline: string;
  tier: ProjectTier;
  /** Short qualifier shown as a small label, e.g. "Graduation project · A+". */
  badge?: string;
  /** Mohamed's role, when the project was a team effort. */
  role?: string;
  /** Technologies used, most important first. Empty if not yet known. */
  stack: string[];
  /** The problem, only when the source states it. */
  problem?: string;
  /** What was built: short, factual bullets. */
  built: string[];
  layers?: ProjectLayers;
  decisions?: KeyDecision[];
  links: ProjectLink[];
  images?: ProjectImage[];
  /** Generate a case-study page. Defaults to true for non-archive projects. */
  caseStudy?: boolean;
}

export const linkLabels: Record<LinkKind, string> = {
  live: "Live site",
  repo: "Code",
  "repo-frontend": "Frontend code",
  "repo-backend": "Backend code",
  "api-docs": "API docs",
};

export const layerLabels: Record<keyof ProjectLayers, string> = {
  interface: "Interface",
  api: "API",
  data: "Data",
};

export const projects: Project[] = [
  // ── Featured ──────────────────────────────────────────────────────────────
  {
    slug: "ecommerce-platform",
    title: "E-Commerce Platform",
    tagline:
      "A full-stack store with an Angular frontend and a NestJS API, deployed and connected end to end.",
    tier: "featured",
    badge: "Full-stack · Flagship",
    stack: ["Angular", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Stripe", "Docker"],
    built: [
      "Angular frontend for browsing, cart, checkout and an admin dashboard, consuming the NestJS/Prisma backend.",
      "Clean Architecture backend: controllers → services → repository interfaces → Prisma.",
      "JWT access/refresh rotation, RBAC, Google OAuth, email verification, password reset and rate limiting.",
      "Transactional checkout with atomic stock updates that prevent overselling.",
      "Stripe PaymentIntents with idempotency keys and signature-verified webhooks.",
      "Jest/Supertest tests, GitHub Actions CI (lint, tests, build, Docker) and Swagger/OpenAPI 3 docs.",
      "Deployed on Railway (API) and Vercel (frontend).",
    ],
    layers: {
      interface: [
        "Angular storefront: browsing, cart and checkout",
        "Admin dashboard",
      ],
      api: [
        "NestJS with Clean Architecture",
        "JWT access/refresh rotation, RBAC, Google OAuth",
        "Email verification, password reset, rate limiting",
        "Stripe PaymentIntents with idempotency keys and verified webhooks",
      ],
      data: [
        "PostgreSQL with Prisma",
        "Transactional checkout with atomic stock updates",
      ],
    },
    decisions: [
      {
        title: "Atomic stock updates inside a checkout transaction",
        detail:
          "Stock is decremented in the same transaction that creates the order, so two buyers cannot both purchase the last item.",
      },
      {
        title: "Idempotency keys on Stripe PaymentIntents",
        detail:
          "A retried payment request reuses its key, so Stripe treats it as the same payment rather than charging twice.",
      },
      {
        title: "Repository interfaces between services and Prisma",
        detail:
          "Services depend on repository interfaces, not on Prisma directly, following Clean Architecture.",
      },
    ],
    links: [
      { kind: "live", href: "https://ecommerce-frontend-nqbt.vercel.app/" },
      { kind: "api-docs", href: "https://ecommerce-api.hostless.app/api/docs", label: "API docs (Swagger)" },
      { kind: "repo-backend", href: "https://github.com/mohamedelbeek55/ecommerce-api-nestjs" },
    ],
  },
  {
    slug: "sakan-arish",
    title: "Sakan Arish",
    tagline:
      "A mobile-first Arabic (RTL) student housing platform with an admin dashboard and review queue.",
    tier: "featured",
    badge: "Student housing · Arabic, RTL",
    stack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Supabase", "shadcn/ui"],
    built: [
      "Mobile-first RTL web app (Next.js App Router, React 19) where students filter listings, view galleries and YouTube tours, and contact owners directly via WhatsApp.",
      "Admin dashboard with Supabase Auth and protected routes: CRUD with multi-image upload to Supabase Storage, one-click availability toggle and a review queue for owner submissions.",
      "Forms built with React Hook Form and Zod, handled by Server Actions.",
      "Supabase PostgreSQL schema with Row Level Security and an atomic approval RPC.",
      "Spam protection with a honeypot and rate limiting; deployed on Vercel.",
    ],
    layers: {
      interface: [
        "Mobile-first Arabic RTL UI (Next.js App Router, React 19)",
        "Listing filters, galleries, YouTube tours, WhatsApp contact",
        "Admin dashboard: CRUD, multi-image upload, availability toggle, review queue",
      ],
      api: [
        "Server Actions with React Hook Form + Zod",
        "Supabase Auth and protected routes",
        "Spam protection: honeypot and rate limiting",
      ],
      data: [
        "Supabase PostgreSQL schema with Row Level Security",
        "Atomic approval RPC",
        "Images in Supabase Storage",
      ],
    },
    decisions: [
      {
        title: "Row Level Security in the database",
        detail:
          "Access rules live in the Supabase PostgreSQL schema itself, alongside protected routes in the app.",
      },
      {
        title: "Approvals through a single atomic RPC",
        detail:
          "Approving an owner submission runs as one database function, so it either completes fully or not at all.",
      },
    ],
    links: [
      { kind: "live", href: "https://sakan-arish.vercel.app/" },
      { kind: "repo", href: "https://github.com/mohamedelbeek55/sakan-arish" },
    ],
  },
  {
    slug: "lexaguide",
    title: "LexaGuide",
    tagline:
      "A legal-tech platform connecting users with lawyers: consultations, legal templates and document generation.",
    tier: "featured",
    badge: "Graduation project · A+",
    role: "Team project. I owned the entire backend (all modules, auth, OTP email verification, sessions) and built some of the frontend pages.",
    stack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Cloudinary", "Zod"],
    built: [
      "48+ REST endpoints across 9 modules: auth, lawyers, consultations, legal templates, document generation, uploads and chatbot.",
      "Role-based JWT auth (User / Lawyer / Admin) with refresh rotation, session revocation, Google OAuth and OTP email verification.",
      "Consultation lifecycle, in-app chat API and admin dashboard.",
      "Deployed serverless on Vercel.",
    ],
    layers: {
      interface: ["Some of the frontend pages"],
      api: [
        "48+ REST endpoints across 9 modules",
        "Role-based JWT auth (User / Lawyer / Admin), refresh rotation, session revocation",
        "Google OAuth and OTP email verification",
        "Consultation lifecycle and in-app chat API",
      ],
      data: ["MongoDB with Mongoose", "Uploads stored on Cloudinary"],
    },
    decisions: [
      {
        title: "Refresh rotation with session revocation",
        detail:
          "Refresh tokens rotate on use and sessions can be revoked, across three roles: User, Lawyer and Admin.",
      },
    ],
    links: [
      { kind: "live", href: "https://lexaguide-frontend.vercel.app/" },
      { kind: "repo-backend", href: "https://github.com/mohamedelbeek55/Graduation-Backend2" },
      { kind: "repo-frontend", href: "https://github.com/mohamedelbeek55/lexaguide-frontend" },
    ],
  },

  // ── Client work ───────────────────────────────────────────────────────────
  {
    slug: "minimal-be-creative",
    title: "Minimal Be Creative",
    tagline: "A portfolio website for a client, reached from a QR code on his business card.",
    tier: "client",
    badge: "Client website",
    stack: ["HTML5", "CSS3", "JavaScript (ES6)", "Swiper", "AOS"],
    problem: "The client needed a place where people could see his past work.",
    built: [
      "A portfolio website that showcases all of the client's projects.",
      "A QR code he prints on his business card: people scan it and land directly on his work.",
    ],
    layers: {
      interface: [
        "Portfolio site showcasing the client's projects",
        "QR code on the business card that opens the site",
      ],
    },
    links: [{ kind: "live", href: "https://minimal1.vercel.app/" }],
  },
  {
    slug: "ahmed-elbeek-website",
    title: "Ahmed Elbeek Import & Export",
    tagline: "The public website for an import and export company, reached from a QR code on the business card.",
    tier: "client",
    badge: "Client website",
    stack: [], // TODO(Mohamed): add the stack used for this site.
    built: ["Public company website, reached via a QR code on the business card."],
    layers: {
      interface: ["Public company website", "QR code on the business card that opens the site"],
    },
    links: [{ kind: "live", href: "https://ahmed-elbeek-website.vercel.app/" }],
    // Not enough source material for a full page yet; the card links to the live site.
    caseStudy: false,
  },

  // ── Archive ───────────────────────────────────────────────────────────────
  {
    slug: "tech-ecommerce-aspnet",
    title: "Tech E-Commerce Web App",
    tagline: "An early academic project: database-backed CRUD and authentication.",
    tier: "archive",
    badge: "Academic project",
    stack: ["ASP.NET MVC", "C#", "SQL Server"],
    built: ["Database-backed CRUD and authentication."],
    links: [],
  },
];

// ── Helpers ─────────────────────────────────────────────────────────────────

export function hasCaseStudy(p: Project): boolean {
  return p.caseStudy ?? p.tier !== "archive";
}

export function projectsByTier(tier: ProjectTier): Project[] {
  return projects.filter((p) => p.tier === tier);
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function caseStudySlugs(): string[] {
  return projects.filter(hasCaseStudy).map((p) => p.slug);
}
