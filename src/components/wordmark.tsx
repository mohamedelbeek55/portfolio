import Link from "next/link";
import { profile } from "@/data/profile";

/**
 * Name + the stack mark: one block split into three bands
 * (Interface / API / Data), the site's one motif. The accent band fills on hover.
 */
export function Wordmark() {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 rounded-sm"
      aria-label={`${profile.name}, home`}
    >
      <span
        aria-hidden="true"
        className="grid size-[22px] grid-rows-3 overflow-hidden rounded-[6px] border-[1.5px] border-ink/80"
      >
        <span className="relative border-b-[1.5px] border-ink/80">
          <span className="absolute inset-0 origin-left scale-x-[0.55] bg-accent transition-transform duration-300 ease-out-soft group-hover:scale-x-100" />
        </span>
        <span className="border-b-[1.5px] border-ink/80" />
        <span />
      </span>
      <span className="font-serif text-[1.35rem] leading-none tracking-[-0.01em] text-ink">
        {profile.name}
      </span>
    </Link>
  );
}
