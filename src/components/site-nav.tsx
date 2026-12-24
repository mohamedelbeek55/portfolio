"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sections } from "@/data/profile";

/** Desktop navigation. On the home page it underlines the section being read. */
export function SiteNav() {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    const inView = new Set<string>();
    // A thin band just above the middle of the screen: one section crosses it at a time.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inView.add(e.target.id);
          else inView.delete(e.target.id);
        }
        setActive(sections.findLast((s) => inView.has(s.id))?.id ?? null);
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => {
      observer.disconnect();
      setActive(null);
    };
  }, [pathname]);

  return (
    <nav aria-label="Main" className="hidden md:block">
      <ul className="flex items-center gap-1">
        {sections.map((s) => {
          const current = active === s.id;
          return (
            <li key={s.id}>
              <Link
                href={`/#${s.id}`}
                aria-current={current ? "location" : undefined}
                className={`group relative inline-flex h-10 items-center px-3 text-[0.9375rem] transition-colors hover:text-ink ${
                  current ? "text-ink" : "text-muted"
                }`}
              >
                {s.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 bottom-1.5 h-0.5 origin-left rounded-full bg-accent transition-transform duration-300 ease-out-soft group-hover:scale-x-100 ${
                    current ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
