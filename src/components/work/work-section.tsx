import Link from "next/link";
import { hasCaseStudy, projectsByTier, type Project } from "@/data/projects";
import { LayersStrip } from "./layers-strip";
import { ProjectCover } from "./project-cover";
import { ProjectLinks, StackList } from "./project-links";

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const titleId = `project-${project.slug}`;
  return (
    <article
      aria-labelledby={titleId}
      className="grid gap-8 border-t border-line py-12 md:grid-cols-12 md:gap-10 md:py-16"
    >
      <div className="flex flex-col gap-5 md:sticky md:top-24 md:col-span-5 md:self-start">
        <p className="flex items-center gap-3 text-sm text-muted">
          <span aria-hidden="true" className="font-serif text-lg text-accent tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          {project.badge}
        </p>
        <h3 id={titleId} className="font-serif text-4xl leading-[1.05] tracking-[-0.01em] text-ink sm:text-[2.75rem]">
          {hasCaseStudy(project) ? (
            <Link
              href={`/projects/${project.slug}`}
              className="decoration-accent decoration-2 underline-offset-[6px] hover:underline"
            >
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>
        <p className="text-lg leading-relaxed text-ink/85">{project.tagline}</p>
        {project.role && (
          <p className="border-l-2 border-accent pl-4 text-[0.9375rem] leading-relaxed text-muted">
            {project.role}
          </p>
        )}
        <StackList stack={project.stack} label={`${project.title} stack`} />
        <div className="pt-2">
          <ProjectLinks project={project} />
        </div>
      </div>

      {/* On phones the cover moves above the text, so each project opens with its picture. */}
      <div className="contents md:col-span-7 md:flex md:flex-col md:gap-5">
        <ProjectCover
          project={project}
          sizes="(min-width: 1152px) 618px, (min-width: 768px) 56vw, 100vw"
          className="order-first rounded-2xl border md:order-none"
        />
        {project.layers && <LayersStrip layers={project.layers} />}
      </div>
    </article>
  );
}

function ClientProject({ project }: { project: Project }) {
  const titleId = `project-${project.slug}`;
  return (
    <article
      aria-labelledby={titleId}
      className="flex flex-col overflow-hidden rounded-3xl border border-line"
    >
      <ProjectCover
        project={project}
        sizes="(min-width: 1152px) 532px, (min-width: 768px) 48vw, 100vw"
        className="border-b"
      />
      <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
        <p className="text-sm text-muted">{project.badge}</p>
        <h4 id={titleId} className="-mt-2 font-serif text-3xl leading-tight text-ink">
          {project.title}
        </h4>
        <p className="leading-relaxed text-ink/85">{project.problem ?? project.tagline}</p>
        {project.layers && <LayersStrip layers={project.layers} compact />}
        <StackList stack={project.stack} label={`${project.title} stack`} />
        <div className="mt-auto pt-1">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

function ArchiveProject({ project }: { project: Project }) {
  return (
    <li className="grid gap-x-8 gap-y-1 border-t border-line py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline">
      <div>
        <h4 className="font-medium text-ink">
          {project.title}
          {project.badge && <span className="ml-2 text-sm font-normal text-muted">· {project.badge}</span>}
        </h4>
        <p className="mt-1 text-[0.9375rem] text-muted">{project.tagline}</p>
      </div>
      <StackList stack={project.stack} label={`${project.title} stack`} />
    </li>
  );
}

export function WorkSection() {
  const featured = projectsByTier("featured");
  const client = projectsByTier("client");
  const archive = projectsByTier("archive");

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="border-t border-line py-20 md:py-28">
        <header className="max-w-2xl">
          <h2 id="work-title" className="font-serif text-5xl leading-none tracking-[-0.02em] text-ink sm:text-6xl">
            Selected work
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Each project lists what I built at each layer: the interface, the API and the data.
          </p>
        </header>

        <div className="mt-14">
          {featured.map((p, i) => (
            <FeaturedProject key={p.slug} project={p} index={i} />
          ))}
        </div>

        {client.length > 0 && (
          <div className="mt-8 border-t border-line pt-14">
            <h3 className="font-serif text-3xl text-ink">Client work</h3>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {client.map((p) => (
                <ClientProject key={p.slug} project={p} />
              ))}
            </div>
          </div>
        )}

        {archive.length > 0 && (
          <div className="mt-20">
            <h3 className="text-sm font-semibold tracking-wide text-muted uppercase">Earlier work</h3>
            <ul className="mt-4 border-b border-line">
              {archive.map((p) => (
                <ArchiveProject key={p.slug} project={p} />
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
