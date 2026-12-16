import { ArrowUpRight, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { profile } from "@/data/profile";
import { CopyEmailButton } from "./copy-email-button";

const external = [
  { label: "LinkedIn", href: profile.links.linkedin, Icon: LinkedinIcon },
  { label: "GitHub", href: profile.links.github, Icon: GithubIcon },
] as const;

export function ContactSection() {
  const { email } = profile.links;

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="border-t border-line py-20 md:py-32">
        <h2
          id="contact-title"
          className="font-serif text-5xl leading-none tracking-[-0.02em] text-ink sm:text-6xl"
        >
          Contact
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          {profile.availability}. Email me, or find me on LinkedIn and GitHub.
        </p>

        <div className="mt-12 flex flex-col items-start gap-5">
          <a
            href={`mailto:${email}`}
            className="font-serif text-[clamp(1.75rem,6.5vw,4rem)] leading-tight break-all text-ink decoration-accent decoration-2 underline-offset-[10px] transition-colors hover:text-accent hover:underline sm:break-normal"
          >
            {email}
          </a>
          <CopyEmailButton email={email} />
        </div>

        <ul className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-8">
          {external.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-10 items-center gap-2 font-medium text-ink transition-colors hover:text-accent"
              >
                <Icon className="size-5" />
                {label}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 text-muted transition-[color,translate] duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  strokeWidth={1.75}
                />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.cvPath}
              download
              className="inline-flex min-h-10 items-center gap-2 font-medium text-ink transition-colors hover:text-accent"
            >
              <Download aria-hidden="true" className="size-5" strokeWidth={1.75} />
              Download CV
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
