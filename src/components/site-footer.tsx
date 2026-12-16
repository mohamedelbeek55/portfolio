import { ArrowUp, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "./brand-icons";

const links = [
  { label: "Email", href: `mailto:${profile.links.email}`, Icon: Mail, external: false },
  { label: "LinkedIn", href: profile.links.linkedin, Icon: LinkedinIcon, external: true },
  { label: "GitHub", href: profile.links.github, Icon: GithubIcon, external: true },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-auto">
      {/* The three-rule motif as the footer's top edge. */}
      <div aria-hidden="true" className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="layers-rule">
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-2xl leading-tight text-ink">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">
            {profile.title} · {profile.location}
          </p>
        </div>

        <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {links.map(({ label, href, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex min-h-10 items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
              >
                <Icon aria-hidden="true" className="size-4" />
                {label}
                {external && <span className="sr-only">(opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 text-xs text-muted sm:px-8">
          <p>Built with Next.js and Tailwind CSS.</p>
          <a
            href="#top"
            className="inline-flex min-h-10 items-center gap-1.5 transition-colors hover:text-ink"
          >
            Back to top
            <ArrowUp aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </footer>
  );
}
