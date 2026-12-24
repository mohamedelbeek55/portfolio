import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SplitSection } from "@/components/split-section";
import { LayersStrip } from "@/components/work/layers-strip";
import { ProjectLinks, StackList } from "@/components/work/project-links";
import { profile } from "@/data/profile";
import { caseStudySlugs, getProject, hasCaseStudy, projects, type Project } from "@/data/projects";
import { openGraphBase } from "@/lib/site";

export function generateStaticParams() {
  return caseStudySlugs().map((slug) => ({ slug }));
}

/** Only projects that have a case study get a page; anything else is a 404. */
function findCaseStudy(slug: string): Project | undefined {
  const project = getProject(slug);
  return project && hasCaseStudy(project) ? project : undefined;
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = findCaseStudy(slug);
  if (!project) return {};
  const shareTitle = `${project.title} — case study by ${profile.name}`;
  return {
    title: `${project.title} — case study`,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      ...openGraphBase,
      type: "article",
      title: shareTitle,
      description: project.tagline,
      url: `/projects/${project.slug}`,
    },
    twitter: { card: "summary_large_image", title: shareTitle, description: project.tagline },
  };
}

function nextCaseStudy(current: Project): Project {
  const list = projects.filter(hasCaseStudy);
  const i = list.findIndex((p) => p.slug === current.slug);
  return list[(i + 1) % list.length];
}

export default async function CaseStudyPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = findCaseStudy(slug);
  if (!project) notFound();

  const next = nextCaseStudy(project);
  const cover = project.images?.[0];
  // A single-layer strip already says everything a small project's bullet
  // list would; only show the detailed list when it adds to the strip.
  const layerCount = Object.values(project.layers ?? {}).filter((l) => l?.length).length;
  const showDetails = project.built.length > 0 && (layerCount === 0 || layerCount > 1);

  return (
    <main id="main-content" className="flex-1">
      <article className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="pt-10 pb-12 md:pt-16 md:pb-16">
          <Link
            href="/#work"
            className="group inline-flex min-h-10 items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-4 transition-transform duration-300 ease-out-soft group-hover:-translate-x-0.5"
              strokeWidth={1.75}
            />
            All work
          </Link>

          {project.badge && <p className="mt-10 text-sm text-accent">{project.badge}</p>}
          <h1 className="mt-3 font-serif text-[clamp(3rem,8vw,5.5rem)] leading-[0.98] tracking-[-0.02em] text-ink">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink/85">{project.tagline}</p>

          {project.role && (
            <p className="mt-6 max-w-2xl border-l-2 border-accent pl-4 leading-relaxed text-muted">
              {project.role}
            </p>
          )}

          <div className="mt-8 flex flex-col gap-6">
            <StackList stack={project.stack} label={`${project.title} stack`} />
            <ProjectLinks project={project} showCaseStudy={false} />
          </div>
        </header>

        {cover && (
          <div className="relative mb-12 md:mb-16">
            <Image
              src={cover.src}
              alt={cover.alt}
              width={cover.width}
              height={cover.height}
              sizes="(min-width: 1152px) 1088px, 100vw"
              preload
              className="h-auto w-full rounded-2xl border border-line bg-surface md:rounded-3xl"
            />
            {project.phone && (
              <Image
                src={project.phone.src}
                alt={project.phone.alt}
                width={project.phone.width}
                height={project.phone.height}
                sizes="(min-width: 1152px) 218px, 22vw"
                className="absolute right-[4%] -bottom-6 h-auto w-[22%] rounded-xl border-2 border-bg shadow-[0_16px_48px_-12px_rgb(15_23_42/0.45)] md:-bottom-10 md:w-[20%] md:rounded-3xl md:border-4"
              />
            )}
          </div>
        )}

        {project.problem && (
          <SplitSection headingId="problem" title="The problem" className="py-12 md:py-16">
            <p className="max-w-2xl text-xl leading-relaxed text-ink/85">{project.problem}</p>
          </SplitSection>
        )}

        <SplitSection headingId="built" title="What I built" className="py-12 md:py-16">
          <div className="flex flex-col gap-10">
            {project.layers && <LayersStrip layers={project.layers} />}
            {showDetails && (
              <div>
                <h3 className="text-sm font-semibold tracking-wide text-muted uppercase">In detail</h3>
                <ul className="mt-5 grid max-w-3xl gap-4">
                  {project.built.map((item) => (
                    <li key={item} className="flex gap-4 leading-relaxed text-ink/85">
                      <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </SplitSection>

        {project.decisions && project.decisions.length > 0 && (
          <SplitSection headingId="decisions" title="Key decisions" className="py-12 md:py-16">
            <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line">
              {project.decisions.map((d, i) => (
                <li key={d.title} className="grid gap-2 bg-bg p-6 sm:grid-cols-[3rem_minmax(0,1fr)] sm:p-7">
                  <span aria-hidden="true" className="font-serif text-2xl leading-none text-accent tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-medium text-ink">{d.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{d.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </SplitSection>
        )}

        {project.images && project.images.length > 1 && (
          <SplitSection headingId="screens" title="Screens" className="py-12 md:py-16">
            <div className="grid gap-10">
              {project.images.slice(1).map((img) => (
                <figure key={img.src}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes="(min-width: 1152px) 808px, (min-width: 768px) 64vw, 100vw"
                    className="h-auto w-full rounded-2xl border border-line bg-surface"
                  />
                  {img.caption && <figcaption className="mt-3 text-sm text-muted">{img.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </SplitSection>
        )}

      </article>

      {next.slug !== project.slug && (
        <nav aria-label="Next case study" className="mt-8 border-t border-line">
          <Link
            href={`/projects/${next.slug}`}
            className="group mx-auto flex max-w-6xl items-end justify-between gap-6 px-5 py-14 sm:px-8 md:py-20"
          >
            <span>
              <span className="block text-sm text-muted">Next case study</span>
              <span className="mt-2 block font-serif text-[clamp(2.25rem,6vw,4rem)] leading-none text-ink transition-colors group-hover:text-accent">
                {next.title}
              </span>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="mb-2 size-8 shrink-0 text-muted transition-[color,translate] duration-300 ease-out-soft group-hover:translate-x-1 group-hover:text-accent"
              strokeWidth={1.25}
            />
          </Link>
        </nav>
      )}
    </main>
  );
}
