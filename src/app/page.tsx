import { profile, sections } from "@/data/profile";

// Phase 2 shell: section anchors exist so the navigation works.
// Each section is built in its own phase (hero 4, work 5, skills/about/contact 7).
export default function Home() {
  return (
    <main id="main-content" className="flex-1">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <h1 className="font-serif text-5xl leading-[1.02] tracking-[-0.02em] text-ink sm:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-4 text-lg text-muted">{profile.title}</p>
      </div>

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
