import { Hero } from "@/components/hero";
import { WorkSection } from "@/components/work/work-section";
import { sections } from "@/data/profile";

// Skills, About and Contact are stubs until phase 7.
export default function Home() {
  return (
    <main id="main-content" className="flex-1">
      <Hero />
      <WorkSection />

      {sections
        .filter((s) => s.id !== "work")
        .map((s) => (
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
