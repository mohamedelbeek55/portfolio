import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { GithubIcon } from "@/components/brand-icons";
import { TechIcon } from "@/components/tech-icon";
import { hasCaseStudy, linkLabels, type Project } from "@/data/projects";

/** Links on the home page cards: the case study (if there is one), then external links. */
export function ProjectLinks({ project }: { project: Project }) {
  const showCaseStudy = hasCaseStudy(project);
  if (!showCaseStudy && project.links.length === 0) return null;

  return (
    <div className="flex flex-col items-start gap-3">
      {showCaseStudy && (
        <Link
          href={`/projects/${project.slug}`}
          className="group inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-bg transition-colors hover:bg-accent hover:text-accent-ink"
        >
          Read case study
          <span className="sr-only">: {project.title}</span>
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5"
            strokeWidth={1.75}
          />
        </Link>
      )}
      {project.links.length > 0 && (
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
          {project.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-10 items-center gap-1 text-sm font-medium text-ink underline decoration-line-strong decoration-1 underline-offset-[5px] transition-colors hover:text-accent hover:decoration-accent"
              >
                {link.label ?? linkLabels[link.kind]}
                <span className="sr-only">: {project.title} (opens in a new tab)</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** External links as buttons, for the top of the case-study page. The live site leads. */
export function ProjectActions({ project }: { project: Project }) {
  if (project.links.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-2 sm:gap-3">
      {project.links.map((link) => {
        const isLive = link.kind === "live";
        const Icon = link.kind === "api-docs" ? FileText : GithubIcon;
        return (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group inline-flex h-12 items-center gap-2 rounded-full text-[0.9375rem] font-medium ${
                isLive
                  ? "bg-accent px-6 text-accent-ink transition-[filter] hover:brightness-110"
                  : "border border-line-strong px-4 text-ink sm:px-5 transition-colors hover:border-accent hover:text-accent"
              }`}
            >
              {!isLive && <Icon aria-hidden="true" className="size-4" />}
              {link.label ?? linkLabels[link.kind]}
              <span className="sr-only">: {project.title} (opens in a new tab)</span>
              {isLive && (
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** The project's technologies as small tags with their logos. */
export function StackList({ stack, label }: { stack: string[]; label: string }) {
  if (stack.length === 0) return null;
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5 text-[0.8125rem] text-ink/85">
      {stack.map((tech) => (
        <li
          key={tech}
          className="flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2 py-1 whitespace-nowrap"
        >
          <TechIcon name={tech} className="size-3.5" />
          {tech}
        </li>
      ))}
    </ul>
  );
}
