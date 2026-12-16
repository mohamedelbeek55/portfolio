"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import { profile, sections } from "@/data/profile";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    // Close if the viewport grows past the mobile breakpoint.
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-accent-soft"
      >
        {open ? (
          <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
        ) : (
          <Menu aria-hidden="true" className="size-5" strokeWidth={1.75} />
        )}
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-16 border-b border-line bg-bg shadow-[0_24px_48px_-24px_rgb(15_23_42/0.25)] transition-[opacity,translate] duration-200 ease-out-soft starting:-translate-y-2 starting:opacity-0"
      >
        <nav aria-label="Main" className="mx-auto max-w-6xl px-5 pt-2 pb-6 sm:px-8">
          <ul>
            {sections.map((s, i) => (
              <li key={s.id} className="border-b border-line">
                <Link
                  href={`/#${s.id}`}
                  onClick={close}
                  className="flex items-baseline justify-between py-4 font-serif text-[1.75rem] leading-none text-ink"
                >
                  {s.label}
                  <span aria-hidden="true" className="font-sans text-xs text-muted tabular-nums">
                    0{i + 1}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={profile.cvPath}
            download
            onClick={close}
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-accent-ink"
          >
            <Download aria-hidden="true" className="size-4" strokeWidth={1.75} />
            Download CV
          </a>
        </nav>
      </div>
    </div>
  );
}
