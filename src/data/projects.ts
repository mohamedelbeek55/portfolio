// ============================================================================
// Projects — the single source for every project on the site.
//
// To add a project: append one object to `projects`. Array order is display
// order. Nothing else needs to change: cards, case-study pages
// (/projects/[slug]) and the sitemap all read from this file.
//
// Every fact here comes from PORTFOLIO_CONTEXT.md or the project's own code.
// Do not add numbers, outcomes or technologies that are in neither.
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
  /** Path under /public, e.g. "/projects/sakan-arish/home.webp". */
  src: string;
  alt: string;
  /** Shown under the image in the case study's Screens section. */
  caption?: string;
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
  /** Screenshots. The first one (16:10) is the cover, on cards and at the top of the case study. */
  images?: ProjectImage[];
  /** Phone screenshot, shown over the cover on the case-study page. */
  phone?: ProjectImage;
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
    images: [
      {
        src: "/projects/ecommerce-platform/home.webp",
        alt: "The storefront home page: a furniture hero with Shop Collection and Create Account buttons",
        width: 1760,
        height: 1100,
      },
      {
        src: "/projects/ecommerce-platform/products.webp",
        alt: "Product listing with search, category, price and sort filters beside a grid of products",
        caption: "Product listing with search, filters and sorting",
        width: 1760,
        height: 1100,
      },
      {
        src: "/projects/ecommerce-platform/api-docs.webp",
        alt: "Swagger documentation listing the cart, orders and Stripe payment endpoints",
        caption: "The API documented in Swagger: cart, orders and payments",
        width: 1760,
        height: 916,
      },
    ],
    phone: {
      src: "/projects/ecommerce-platform/mobile.webp",
      alt: "The storefront home page on a phone",
      width: 640,
      height: 1385,
    },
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
    images: [
      {
        src: "/projects/sakan-arish/home.webp",
        alt: "The Arabic home page with housing search filters by area, type and budget",
        width: 1760,
        height: 1100,
      },
      {
        src: "/projects/sakan-arish/listings.webp",
        alt: "Two student housing listings with photos, monthly price, location and a WhatsApp button",
        caption: "Listings with price, location and a WhatsApp button",
        width: 1760,
        height: 1100,
      },
    ],
    phone: {
      src: "/projects/sakan-arish/mobile.webp",
      alt: "The Arabic home page on a phone",
      width: 640,
      height: 1385,
    },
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
    images: [
      {
        src: "/projects/lexaguide/services.webp",
        alt: "The LexaGuide services: legal procedures, document generation, contract analysis, chat bot and Middle East law expert",
        width: 1760,
        height: 1100,
      },
      {
        src: "/projects/lexaguide/login.webp",
        alt: "The login form with email, password and a forgot-password link",
        caption: "Sign-in, backed by the auth API",
        width: 1760,
        height: 1100,
      },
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
    images: [
      {
        src: "/projects/minimal-be-creative/home.webp",
        alt: "The Arabic home page for a kitchen and interior design business, over a photo of a kitchen",
        width: 1760,
        height: 1100,
      },
      {
        src: "/projects/minimal-be-creative/services.webp",
        alt: "The services carousel with kitchens, dressing rooms and bathrooms",
        caption: "Services carousel",
        width: 1760,
        height: 1100,
      },
    ],
    phone: {
      src: "/projects/minimal-be-creative/mobile.webp",
      alt: "The Arabic home page on a phone",
      width: 640,
      height: 1385,
    },
  },
  {
    slug: "ahmed-elbeek-import-export",
    title: "Ahmed Elbeek Import & Export",
    tagline: "A public website and an internal operations system for an import and export company.",
    tier: "client",
    badge: "Client website and internal system",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"],
    problem:
      "The company needed a public page its business card could lead to, and one place to run its truck convoys and work out their costs, from a phone as well as a desktop.",
    built: [
      "Website: Arabic (RTL) and English versions covering the company's services, the ports it works in and photos of its operations, with dark mode.",
      "Website: WhatsApp contact, a contact card visitors can save, and a QR code on the business card that opens the site.",
      "System: convoys grouped by port and by stage, from loading to entering the port to unloading, with a driver list for each one.",
      "System: a cost calculator for freight, overnight stays, customs clearance and extra items, with a running total.",
      "System: invoices and driver lists exported as PDF, with invoices shared to WhatsApp from the phone.",
      "System: automated tests for the cost rules.",
      "The system is internal to the company, so it isn't linked here, and its screenshots use made-up data.",
    ],
    layers: {
      interface: [
        "Company website in Arabic (RTL) and English",
        "Internal system for convoys, costs and PDF invoices, on phone and desktop",
      ],
      data: ["Supabase PostgreSQL: convoys, trucks, costs and issued documents"],
    },
    decisions: [
      {
        title: "Overnight stays counted from the dates",
        detail:
          "The system works out the nights from the loading and unloading dates and leaves both of those days out, so nobody has to count them by hand.",
      },
      {
        title: "Invoices sent as files, not links",
        detail:
          "On a phone, the invoice PDF goes through the native share sheet, so it reaches WhatsApp as an attachment. Browsers that can't share files download it instead.",
      },
    ],
    links: [{ kind: "live", href: "https://ahmed-elbeek-website.vercel.app/", label: "Company website" }],
    images: [
      {
        src: "/projects/ahmed-elbeek-import-export/home.webp",
        alt: "The Arabic home page of the import and export company, over a photo of a truck yard at a border crossing",
        width: 1760,
        height: 1100,
      },
      {
        src: "/projects/ahmed-elbeek-import-export/system-convoys.webp",
        alt: "The convoy list in Arabic, grouped into convoys still outside the port, inside the port and finished",
        caption: "Internal system: convoys by port and stage (made-up data)",
        width: 1760,
        height: 1100,
      },
      {
        src: "/projects/ahmed-elbeek-import-export/system-costs.webp",
        alt: "The cost calculator, with loading and unloading dates and prices beside an invoice summary and total",
        caption: "Internal system: cost calculator with a running total (made-up data)",
        width: 1760,
        height: 1100,
      },
      {
        src: "/projects/ahmed-elbeek-import-export/system-invoice.webp",
        alt: "An Arabic invoice with the company header, convoy details, itemised costs and the total due",
        caption: "Internal system: the invoice, ready to share as a PDF (made-up data)",
        width: 1456,
        height: 1266,
      },
    ],
    phone: {
      src: "/projects/ahmed-elbeek-import-export/mobile.webp",
      alt: "The company's Arabic home page on a phone",
      width: 640,
      height: 1385,
    },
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
