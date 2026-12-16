// Shared pieces for the generated Open Graph images (next/og).
// next/og only understands inline styles and flexbox, so everything here is
// plain style objects. Colours are the light theme tokens from globals.css.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteUrl } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export const ogColors = {
  bg: "#f7f8fa",
  surface: "#ffffff",
  ink: "#0f172a",
  muted: "#5b6475",
  line: "#e2e6ec",
  lineStrong: "#c9d0da",
  accent: "#0f766e",
  accentSoft: "#e3f1ef",
} as const;

/** Same order and weights as the layer markers on the site (accent, ink/40, ink/25). */
export const ogLayerMarker = {
  interface: ogColors.accent,
  api: "rgba(15, 23, 42, 0.4)",
  data: "rgba(15, 23, 42, 0.25)",
} as const;

/** "portfolio-alpha-liard-14.vercel.app", or the custom domain once it is set. */
export const siteHost = new URL(siteUrl).host;

const fontDir = join(process.cwd(), "src/assets/fonts");
const [serif, serifItalic, sans, sansSemiBold] = await Promise.all(
  [
    "InstrumentSerif-Regular.ttf",
    "InstrumentSerif-Italic.ttf",
    "InstrumentSans-Regular.ttf",
    "InstrumentSans-SemiBold.ttf",
  ].map((file) => readFile(join(fontDir, file))),
);

export const ogFonts = [
  { name: "Instrument Serif", data: serif, weight: 400, style: "normal" },
  { name: "Instrument Serif", data: serifItalic, weight: 400, style: "italic" },
  { name: "Instrument Sans", data: sans, weight: 400, style: "normal" },
  { name: "Instrument Sans", data: sansSemiBold, weight: 600, style: "normal" },
] as const satisfies {
  name: string;
  data: Buffer;
  weight: 400 | 600;
  style: "normal" | "italic";
}[];

/** The site mark: one block split into three bands, the top one partly filled. */
export function OgMark({ size = 40 }: { size?: number }) {
  const stroke = Math.max(2, Math.round(size / 14));
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: size,
        height: size,
        border: `${stroke}px solid ${ogColors.ink}`,
        borderRadius: size * 0.27,
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", flex: 1, borderBottom: `${stroke}px solid ${ogColors.ink}` }}>
        <div style={{ width: "55%", height: "100%", background: ogColors.accent }} />
      </div>
      <div style={{ display: "flex", flex: 1, borderBottom: `${stroke}px solid ${ogColors.ink}` }} />
      <div style={{ display: "flex", flex: 1 }} />
    </div>
  );
}

/** The footer's layered rule: an accent line over two quieter ones. */
export function OgLayersRule() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5, width: "100%" }}>
      <div style={{ height: 3, background: ogColors.accent }} />
      <div style={{ height: 1.5, background: ogColors.lineStrong }} />
      <div style={{ height: 1.5, background: ogColors.line }} />
    </div>
  );
}

/** Top row: mark (+ name, when the card isn't already about the name) and the site host. */
export function OgHeader({ name }: { name?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <OgMark size={36} />
        {name && (
          <div style={{ fontFamily: "Instrument Serif", fontSize: 34, color: ogColors.ink }}>{name}</div>
        )}
      </div>
      <div style={{ fontFamily: "Instrument Sans", fontSize: 22, color: ogColors.muted }}>{siteHost}</div>
    </div>
  );
}
