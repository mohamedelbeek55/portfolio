import { Hero } from "@/components/hero";
import { sections } from "@/data/profile";

// Sections below the hero are stubs until their phase (work 5, skills/about/contact 7).
export default function Home() {
  return (
    <main id="main-content" className="flex-1">
      <Hero />

      {sections.map((s) => (
        <section
          key={s.id}
          id={s.id}
          aria-labelledby={`${s.id}-title`}
          className="mx-auto max-w-6xl border-t border-line px-5 py-16 sm:px-8"
        >
          <h2 id={`${s.id}-title`} className="font-serif text-4xl text-ink">
            {s.label}
          </h2>
        </section>
      ))}
    </main>
  );
}
