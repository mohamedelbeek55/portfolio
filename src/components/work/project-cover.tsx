import Image from "next/image";
import Link from "next/link";
import { hasCaseStudy, type Project } from "@/data/projects";

/**
 * A project's first screenshot, on the home page cards. Clicking it goes where
 * the card's main link goes, so it is hidden from keyboard and screen readers
 * to avoid announcing the same link twice.
 */
export function ProjectCover({
  project,
  sizes,
  className = "",
}: {
  project: Project;
  sizes: string;
  className?: string;
}) {
  const cover = project.images?.[0];
  if (!cover) return null;

  const image = (
    <Image
      src={cover.src}
      alt=""
      width={cover.width}
      height={cover.height}
      sizes={sizes}
      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out-soft group-hover/cover:scale-[1.02]"
    />
  );
  const frame = `group/cover block overflow-hidden border-line bg-surface ${className}`;
  const live = project.links.find((l) => l.kind === "live");

  if (hasCaseStudy(project)) {
    return (
      <Link href={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true" className={frame}>
        {image}
      </Link>
    );
  }
  if (live) {
    return (
      <a href={live.href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className={frame}>
        {image}
      </a>
    );
  }
  return <div className={frame}>{image}</div>;
}
