import { GraduationCap, Languages, MapPin, Wrench, type LucideIcon } from "lucide-react";
import { SplitSection } from "@/components/split-section";
import { education, profile, spokenLanguages, training } from "@/data/profile";

function Fact({
  term,
  Icon,
  children,
}: {
  term: string;
  Icon: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2 border-t border-line py-6 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6">
      <dt className="flex items-center gap-2.5 self-start text-[0.8125rem] font-semibold tracking-wide text-ink uppercase">
        <Icon aria-hidden="true" className="size-[1.125rem] text-accent" strokeWidth={1.75} />
        {term}
      </dt>
      <dd className="text-ink/85">{children}</dd>
    </div>
  );
}

export function AboutSection() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <SplitSection id="about" title="About" size="lg" className="py-20 md:py-28">
        <p className="max-w-3xl text-xl leading-relaxed text-ink/85 sm:text-[1.375rem]">{profile.about}</p>

        <dl className="mt-12 border-b border-line">
          <Fact term="Education" Icon={GraduationCap}>
            <p className="font-medium text-ink">{education.degree}</p>
            <p className="mt-1 text-muted">
              {education.school} · {education.graduated} · {education.grade}
            </p>
          </Fact>
          <Fact term="Training" Icon={Wrench}>
            <ul className="grid gap-2">
              {training.map((t) => (
                <li key={t.title}>
                  <span className="text-ink">{t.title}</span>
                  <span className="text-muted"> · {t.detail}</span>
                </li>
              ))}
            </ul>
          </Fact>
          <Fact term="Languages" Icon={Languages}>
            {spokenLanguages.map((l, i) => (
              <span key={l.name}>
                {i > 0 && <span className="text-muted"> · </span>}
                <span className="text-ink">{l.name}</span>
                <span className="text-muted"> ({l.level.toLowerCase()})</span>
              </span>
            ))}
          </Fact>
          <Fact term="Location" Icon={MapPin}>
            {profile.location} <span className="text-muted">· {profile.availability.toLowerCase()}</span>
          </Fact>
        </dl>
      </SplitSection>
    </div>
  );
}
