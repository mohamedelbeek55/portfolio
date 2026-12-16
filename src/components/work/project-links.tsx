import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { hasCaseStudy, linkLabels, type Project } from "@/data/projects";

/**
 * Case-study link (if the project has a page) followed by external links.
 * Pass `showCaseStudy={false}` on the case-study page itself.
 */
export function ProjectLinks({
  project,
  showCaseStudy = hasCaseStudy(project),
}: {
  project: Project;
  showCaseStudy?: boolean;
}) {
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

/** Plain stack list, separated by middle dots that trail (never lead a line). */
export function StackList({ stack, label }: { stack: string[]; label: string }) {
  if (stack.length === 0) return null;
  return (
    <ul aria-label={label} className="flex flex-wrap gap-y-1 text-sm text-muted">
      {stack.map((tech, i) => (
        <li key={tech} className="flex items-center whitespace-nowrap">
          {tech}
          {i < stack.length - 1 && (
            <span aria-hidden="true" className="px-2 text-line-strong">
              ·
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
