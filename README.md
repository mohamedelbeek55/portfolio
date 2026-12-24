# Mohamed Elbeek — Portfolio

My personal site: who I am, what I build, and how to reach me.
I'm a full-stack developer (React / Next.js on the front, NestJS / Node.js behind it) based in Cairo, Egypt.

Live: https://mohamed-elbeek.vercel.app

## The idea: Front to Back

Every project is shown as the layers I built: **Interface**, **API** and **Data**.
A project only lists the layers that were my own work, so a recruiter can see at a glance what I did at each level of the stack.
The same three bands appear in the logo, the icons and the share images.

## What's on the site

- **Home** (`/`): hero with my photo and title, selected work, skills, about and contact.
- **Case studies** (`/projects/[slug]`): the problem, what I built at each layer, key decisions, screenshots and links.
  Featured and client projects get a page; archive projects stay as a single row on the home page.
- **Light and dark themes**: follows the system setting, with a toggle that remembers the choice and doesn't flash on load.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Cache Components), React 19, TypeScript
- Tailwind CSS v4
- Instrument Serif and Instrument Sans through `next/font`
- [Lucide](https://lucide.dev) icons
- `next/og` for the share images
- Deployed on Vercel

No animation or 3D libraries: the little motion there is uses plain CSS.

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run lint
npm run build
npm run start      # serves the production build
```

## Editing the content

All content lives in `src/data`. The pages read from these files, so content changes never need layout changes.

| File | What it holds |
| --- | --- |
| `src/data/profile.ts` | Name, title, value statement, about text, links, education, training, languages, photo and CV path |
| `src/data/projects.ts` | Every project: cards, case-study pages and sitemap entries all come from here |
| `src/data/skills.ts` | Skill groups and the "Currently exploring" line |

### Adding a project

Append one object to `projects` in `src/data/projects.ts`. Array order is display order.

- `tier`: `"featured"` (large card), `"client"` (work for a real client) or `"archive"` (one compact row).
- `layers`: what I built at each layer (`interface`, `api`, `data`). Leave out any layer that wasn't my work; its row won't be shown.
- `caseStudy`: set to `false` to skip the `/projects/[slug]` page. Archive projects never get one.
- `images`: put the files under `public/projects/<slug>/` and give each one alt text and its real width and height.
  The first one is the cover (16:10); the rest appear under Screens. `phone` is an optional phone screenshot.

The case-study page, its share image and the sitemap entry appear automatically.

### Photo and CV

- Photo: `public/images/mohamed-portrait.jpg` (3:4). To use a new photo, update `profile.photo` with its path and size.
  The home share image picks it up too.
- CV: `public/Mohamed_Elbeek_CV.pdf`. Replace the file and keep the name, or change `profile.cvPath`.

## Domain and SEO

The site URL comes from one place, `src/lib/site.ts`:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

Without it, the Vercel URL above is used. Set it in the Vercel project settings once a custom domain exists.
Metadata, canonical URLs, `sitemap.xml`, `robots.txt`, JSON-LD and the address printed on the share images all follow it.

What's generated:

- Page titles, descriptions and Open Graph / Twitter tags on every page
- Share images: one for the home page and one per case study (`opengraph-image.tsx`)
- Icons: an SVG favicon that follows the system theme, `favicon.ico`, an Apple touch icon and a web manifest
- JSON-LD (`Person` and `WebSite`) on the home page

The share images need static TTF fonts, which `next/og` can read; they live in `src/assets/fonts` (SIL Open Font License, see the README there).

## Accessibility and motion

- Semantic landmarks and headings, a skip link, visible keyboard focus, and alt text on every image
- Text contrast meets WCAG AA in both themes
- Motion is limited to a short hero entrance and the layer rows settling in as you scroll.
  With `prefers-reduced-motion: reduce`, nothing moves.

## Project structure

```text
src/
  app/            routes, metadata files (icons, share images, sitemap, robots, manifest)
    projects/[slug]/   case-study pages
  components/     header, footer, hero, sections and the work / layers components
  data/           profile, projects, skills (the content)
  lib/            site URL and metadata helpers, theme script, share-image helpers, JSON-LD
  assets/fonts/   TTF fonts for the share images
public/           photo, CV and project screenshots (public/projects/)
```
