import {
  Binary,
  Box,
  Boxes,
  CodeXml,
  Database,
  FlaskConical,
  Hash,
  Layers,
  Mail,
  MonitorSmartphone,
  Route,
  Shapes,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { brandMarks } from "@/lib/brand-marks";

type BrandKey = keyof typeof brandMarks;

/** Technologies with a logo. Keys are names as written in src/data, without versions or details. */
const brands: Record<string, BrandKey> = {
  React: "react",
  "Next.js": "nextdotjs",
  Angular: "angular",
  "Tailwind CSS": "tailwindcss",
  "shadcn/ui": "shadcnui",
  "React Hook Form": "reacthookform",
  HTML5: "html5",
  CSS3: "css",
  NestJS: "nestjs",
  "Node.js": "nodedotjs",
  "Express.js": "express",
  "JWT Auth": "jsonwebtokens",
  JWT: "jsonwebtokens",
  Zod: "zod",
  PostgreSQL: "postgresql",
  Supabase: "supabase",
  MongoDB: "mongodb",
  Redis: "redis",
  Prisma: "prisma",
  Mongoose: "mongoose",
  TypeScript: "typescript",
  JavaScript: "javascript",
  "C++": "cplusplus",
  Python: "python",
  Stripe: "stripe",
  "Google OAuth": "google",
  Cloudinary: "cloudinary",
  WhatsApp: "whatsapp",
  Docker: "docker",
  "Docker Compose": "docker",
  "GitHub Actions": "githubactions",
  Vercel: "vercel",
  Railway: "railway",
  Jest: "jest",
  "Swagger / OpenAPI 3": "swagger",
  "Git/GitHub PR workflow": "git",
  Postman: "postman",
  Swiper: "swiper",
  "ASP.NET MVC": "dotnet",
};

/** Concepts, and technologies whose logo is missing or unreadable this small, get a plain line icon. */
const concepts: Record<string, LucideIcon> = {
  "RTL / responsive design": MonitorSmartphone,
  "REST APIs": Route,
  RBAC: ShieldCheck,
  "Clean Architecture": Layers,
  "Repository Pattern": Boxes,
  MySQL: Database,
  "SQL Server": Database,
  SQL: Database,
  "C#": Hash,
  Nodemailer: Mail,
  Supertest: FlaskConical,
  DSA: Binary,
  OOP: Box,
  "Design Patterns": Shapes,
  AOS: Sparkles,
};

/** Splits "Next.js (App Router, Server Actions)" into its name and detail. */
export function splitTech(label: string): { name: string; detail?: string } {
  const match = /^(.+?) \((.+)\)$/.exec(label);
  return match ? { name: match[1], detail: match[2] } : { name: label };
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Brand colours, nudged only where they would vanish on the light or dark surface. */
function themeColors(key: BrandKey, hex: string): { light: string; dark: string } {
  const lum = luminance(hex);
  // The PostgreSQL mark is thin outlines, so it needs more light than a solid logo.
  const dim = lum < 0.15 || key === "postgresql";
  return {
    light: lum > 0.4 ? `color-mix(in oklab, ${hex} 72%, #0f172a)` : hex,
    dark:
      lum < 0.03 ? "var(--ink)" : dim ? `color-mix(in oklab, ${hex} 65%, #ffffff)` : hex,
  };
}

/** Logo or line icon for a technology. Decorative: always sits next to the name. */
export function TechIcon({ name, className = "size-4" }: { name: string; className?: string }) {
  const { name: base } = splitTech(name);
  const key = brands[base] ?? brands[base.replace(/ \d+$/, "")];

  if (key) {
    const { hex, path } = brandMarks[key];
    const { light, dark } = themeColors(key, hex);
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        style={{ "--mark": light, "--mark-dark": dark } as React.CSSProperties}
        className={`shrink-0 fill-(--mark) dark:fill-(--mark-dark) ${className}`}
      >
        <path d={path} />
      </svg>
    );
  }

  const Icon = concepts[base] ?? CodeXml;
  return <Icon aria-hidden="true" className={`shrink-0 text-muted ${className}`} strokeWidth={1.75} />;
}
