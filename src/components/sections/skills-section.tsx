import { SplitSection } from "@/components/split-section";
import { splitTech, TechIcon } from "@/components/tech-icon";
import { layerMarker } from "@/components/work/layers-strip";
import { currentlyExploring, skillGroups } from "@/data/skills";

export function SkillsSection() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <SplitSection id="skills" title="Skills" size="lg" className="py-20 md:py-28">
        <div className="grid gap-x-12 gap-y-12 lg:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="flex items-center gap-2.5 text-[0.8125rem] font-semibold tracking-wide text-ink uppercase">
                {group.layer && (
                  <span
                    aria-hidden="true"
                    className={`h-[2px] w-4 rounded-full ${layerMarker[group.layer]}`}
                  />
                )}
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const { name, detail } = splitTech(item);
                  return (
                    <li
                      key={item}
                      className="flex min-h-10 items-center gap-2.5 rounded-xl border border-line bg-surface px-3 py-1.5 text-sm leading-snug text-ink"
                    >
                      <TechIcon name={item} className="size-[1.125rem]" />
                      <span>
                        {name}
                        {detail && <span className="text-[0.8125rem] text-muted"> ({detail})</span>}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {currentlyExploring.length > 0 && (
          <p className="mt-12 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-dashed border-line pt-6 text-[0.9375rem] text-muted">
            <span className="font-medium text-ink">Currently exploring:</span>
            {currentlyExploring.join(" · ")}
          </p>
        )}
      </SplitSection>
    </div>
  );
}
