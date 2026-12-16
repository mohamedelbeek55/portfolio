import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main-content" className="flex flex-1 items-center">
      <div className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8">
        <p className="text-sm text-accent">404</p>
        <h1 className="mt-3 font-serif text-[clamp(2.75rem,7vw,4.5rem)] leading-none text-ink">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-5 max-w-lg text-lg text-muted">
          The link may be old or mistyped. Everything I&apos;ve built is on the home page.
        </p>
        <Link
          href="/#work"
          className="mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-[0.9375rem] font-medium text-accent-ink transition-[filter] hover:brightness-110"
        >
          <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={2} />
          See my work
        </Link>
      </div>
    </main>
  );
}
