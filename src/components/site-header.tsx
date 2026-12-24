import { Download } from "lucide-react";
import { profile } from "@/data/profile";
import { MobileMenu } from "./mobile-menu";
import { SiteNav } from "./site-nav";
import { ThemeToggle } from "./theme-toggle";
import { Wordmark } from "./wordmark";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Wordmark />

        <SiteNav />

        <div className="flex items-center gap-1">
          <a
            href={profile.cvPath}
            download
            className="mr-1 hidden h-9 items-center gap-2 rounded-full border border-line-strong px-4 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent md:inline-flex"
          >
            <Download aria-hidden="true" className="size-4" strokeWidth={1.75} />
            CV
          </a>
          <ThemeToggle />
          <MobileMenu />
        </div>
      </div>
      <span aria-hidden="true" className="scroll-progress" />
    </header>
  );
}
