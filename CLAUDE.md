# CLAUDE.md — Mohamed Elbeek Portfolio

Personal portfolio of Mohamed Elbeek, junior Full-Stack developer (React / Next.js + NestJS / TypeScript).
Audience: recruiters and engineering managers. They should understand who I am and what I build in 30 seconds.

## Stack
Next.js (App Router) + TypeScript + Tailwind CSS, deployed on Vercel.

## Source of truth
- All personal info, skills and projects come from `PORTFOLIO_CONTEXT.md`. Never invent projects, numbers, metrics, clients or skills.
- Project content lives in one data file (e.g. `src/data/projects.ts`). Adding a project = adding one object; no layout changes.

## Design rules
- Hero: my photo on the side + name + clear title ("Full-Stack Developer — React · Next.js · NestJS").
- Simple and elegant but creative. Pick ONE strong design idea and execute it well. No generic template look.
- No 3D, no fake terminal UI, no jargon labels, no simulated metrics, no "coming soon" cards.
- Motion is subtle and purposeful; respect `prefers-reduced-motion`.
- Responsive (mobile first), accessible (contrast, focus states, alt text, semantic HTML), dark/light mode.
- Performance: next/image, no heavy libraries without a reason. Target Lighthouse 90+.
- SEO: metadata, Open Graph image, sitemap.

## Page structure
1. Hero (photo, name, title, one-line value statement, CTAs: View Projects / Download CV / Contact)
2. Featured projects (case-study cards: problem → what I built → key decisions → links)
3. Skills (grouped, only real ones)
4. About / education
5. Contact (email, LinkedIn, GitHub)
Optional: project detail pages `/projects/[slug]`.

## How to work
- Plan first, then implement in small phases. Ask before deleting existing sections or big refactors.
- After UI changes, run the dev server and check the page visually (desktop + mobile width).
- Run `npm run lint` and `npm run build` before saying a task is done.
- Commit per phase with clear messages.
