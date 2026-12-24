import { Fragment } from "react";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { profile } from "@/data/profile";
import { CopyButton } from "./copy-button";

const { email, linkedin, github } = profile.links;
const shortUrl = (url: string) => url.replace(/^https:\/\/(www\.)?/, "");

const channels = [
  { label: "Email", value: email, href: `mailto:${email}`, Icon: Mail, copy: email },
  {
    label: "LinkedIn",
    value: shortUrl(linkedin).replace("linkedin.com", ""),
    href: linkedin,
    Icon: LinkedinIcon,
    copy: linkedin,
  },
  {
    label: "GitHub",
    value: shortUrl(github).replace("github.com/", ""),
    href: github,
    Icon: GithubIcon,
    copy: github,
  },
  { label: "CV", value: "Download as PDF", href: profile.cvPath, Icon: Download },
];

export function ContactSection() {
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

        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {channels.map(({ label, value, href, Icon, copy }) => {
            const external = href.startsWith("https://");
            return (
              <li
                key={label}
                className="group relative flex items-center gap-3 rounded-2xl border border-line bg-surface p-3 transition-colors hover:border-accent sm:gap-4 sm:p-5"
              >
                <span
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent sm:size-12"
                >
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0 flex-1">
                  {/* The link's ::after covers the card, so the whole card is clickable. */}
                  <a
                    href={href}
                    download={label === "CV" || undefined}
                    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                    className="block after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-3 focus-visible:after:outline-accent"
                  >
                    <span className="flex items-center gap-1 text-sm text-muted">
                      {label}
                      {external && (
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-3.5 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.75}
                        />
                      )}
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-ink sm:text-base [overflow-wrap:anywhere]">
                      {/* On very narrow screens an address breaks before the @, not mid-word. */}
                      {value.split("@").map((part, i) => (
                        <Fragment key={part}>
                          {i > 0 && (
                            <>
                              <wbr />@
                            </>
                          )}
                          {part}
                        </Fragment>
                      ))}
                    </span>
                    {external && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                </div>
                {copy && (
                  <CopyButton value={copy} label={label === "Email" ? "Copy email" : `Copy ${label} link`} />
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
