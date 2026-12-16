import { layerLabels, type ProjectLayers } from "@/data/projects";

const order = ["interface", "api", "data"] as const;
/** Marker colour per layer, shared with the Skills section. */
export const layerMarker = { interface: "bg-accent", api: "bg-ink/40", data: "bg-ink/25" } as const;

/**
 * The "Front to Back" strip: one row per layer Mohamed built.
 * Layers missing from the data are not rendered at all.
 * On scroll, each row's marker draws in and the row settles into place, one
 * after another (CSS scroll timeline, see `.layers-strip` in globals.css).
 * Rows light up on hover.
 */
export function LayersStrip({
  layers,
  compact = false,
}: {
  layers: ProjectLayers;
  compact?: boolean;
}) {
  const rows = order
    .map((key) => ({ key, items: layers[key] }))
    .filter((r): r is { key: (typeof order)[number]; items: string[] } =>
      Boolean(r.items?.length),
    );

  if (rows.length === 0) return null;

  return (
    <dl className="layers-strip overflow-hidden rounded-2xl border border-line bg-surface">
      {rows.map(({ key, items }, i) => (
        <div
          key={key}
          style={{ "--row": i } as React.CSSProperties}
          className={`layers-row group/row grid grid-cols-1 gap-x-6 gap-y-2 transition-colors duration-300 hover:bg-accent-soft/60 sm:grid-cols-[7rem_minmax(0,1fr)] ${
            compact ? "px-5 py-4" : "px-5 py-5 sm:px-6"
          } ${i > 0 ? "border-t border-line" : ""}`}
        >
          <dt className="flex items-center gap-2.5 self-start pt-0.5 text-[0.8125rem] font-semibold tracking-wide text-ink uppercase transition-colors group-hover/row:text-accent">
            <span
              aria-hidden="true"
              className={`layers-marker h-[2px] w-4 origin-left rounded-full transition-[width,background-color] duration-300 ease-out-soft group-hover/row:w-6 group-hover/row:bg-accent ${layerMarker[key]}`}
            />
            {layerLabels[key]}
          </dt>
          <dd>
            <ul className="grid gap-1.5 text-[0.9375rem] leading-snug text-ink/85">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
