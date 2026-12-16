import Image from "next/image";
import { ArrowDown, ArrowRight, Download } from "lucide-react";
import { profile } from "@/data/profile";

/** Three rules — Interface / API / Data — running out of the photo frame. */
function FrameRules({ side }: { side: "left" | "right" }) {
  const toLeft = side === "left";
  // Sized to fit inside the column gap (md: 64px, lg: 96px).
  const widths = toLeft
    ? ["w-12 lg:w-20", "w-9 lg:w-14", "w-6 lg:w-9"]
    : ["w-16", "w-12", "w-8"];
  return (
    <span
      aria-hidden="true"
      className={`absolute top-1/2 grid -translate-y-1/2 gap-[7px] ${
        toLeft ? "right-full justify-items-end" : "left-full justify-items-start"
      }`}
    >
      {widths.map((w, i) => (
        <span
          key={w}
          style={{ animationDelay: `${450 + i * 110}ms` }}
          className={`block h-px ${w} animate-draw ${toLeft ? "origin-right" : "origin-left"} ${
            i === 0 ? "bg-accent" : i === 1 ? "bg-ink/35" : "bg-ink/20"
          }`}
        />
      ))}
    </span>
  );
}

export function Hero() {
  const { photo } = profile;

  return (
    <section aria-labelledby="hero-title" className="relative">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-8 pb-20 sm:px-8 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16 md:pt-20 md:pb-28 lg:gap-24">
        {/* Portrait — first on mobile, right column on desktop. */}
        <div className="relative w-32 sm:w-44 md:order-last md:w-[240px] lg:w-[280px]">
          <span
            aria-hidden="true"
            className="absolute inset-0 translate-x-2.5 translate-y-2.5 animate-settle rounded-[20px] bg-accent md:translate-x-3.5 md:translate-y-3.5"
          />
          <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] border border-line bg-surface">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 1024px) 280px, (min-width: 768px) 240px, (min-width: 640px) 176px, 128px"
              preload
              fetchPriority="high"
              className="size-full object-cover"
            />
          </div>
          <span className="hidden md:block">
            <FrameRules side="left" />
          </span>
          <span className="md:hidden">
            <FrameRules side="right" />
          </span>
        </div>

        <div>
          <p
            className="flex animate-rise flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted"
            style={{ animationDelay: "80ms" }}
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            {profile.location}
            <span aria-hidden="true">·</span>
            {profile.availability}
          </p>

          <h1
            id="hero-title"
            className="mt-5 font-serif text-[clamp(3.25rem,9vw,6.25rem)] leading-[0.95] tracking-[-0.025em] text-ink"
          >
            {profile.name}
          </h1>

          <p className="mt-3 font-serif text-[clamp(1.625rem,3.6vw,2.25rem)] leading-tight text-accent italic">
            {profile.title}
          </p>

          <ul
            aria-label="Main stack"
            className="mt-5 flex animate-rise flex-wrap gap-y-1 text-[0.9375rem] text-muted"
            style={{ animationDelay: "160ms" }}
          >
            {profile.stackLine.map((tech, i) => (
              <li key={tech} className="flex items-center whitespace-nowrap">
                {tech}
                {/* Trailing separator, so a wrapped line never starts with a dot. */}
                {i < profile.stackLine.length - 1 && (
                  <span aria-hidden="true" className="px-2 text-line-strong">
                    ·
                  </span>
                )}
              </li>
            ))}
          </ul>

          <p
            className="mt-8 max-w-xl animate-rise text-lg leading-relaxed text-ink/85 sm:text-xl"
            style={{ animationDelay: "240ms" }}
          >
            {profile.valueStatement}
          </p>

          <div
            className="mt-10 flex animate-rise flex-wrap items-center gap-3"
            style={{ animationDelay: "320ms" }}
          >
            <a
              href="#work"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-[0.9375rem] font-medium text-accent-ink transition-[filter] hover:brightness-110"
            >
              View projects
              <ArrowDown
                aria-hidden="true"
                className="size-4 transition-transform duration-300 ease-out-soft group-hover:translate-y-0.5"
                strokeWidth={2}
              />
            </a>
            <a
              href={profile.cvPath}
              download
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 text-[0.9375rem] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <Download aria-hidden="true" className="size-4" strokeWidth={1.75} />
              Download CV
            </a>
            <a
              href="#contact"
              className="group inline-flex h-12 items-center gap-1.5 px-3 text-[0.9375rem] font-medium text-ink underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors hover:decoration-accent"
            >
              Contact
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
