import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { OgHeader, ogColors, ogContentType, ogFonts, ogSize } from "@/lib/og";

export const alt = `${profile.name}, ${profile.title}: ${profile.stackLine.slice(0, 3).join(", ")}`;
export const size = ogSize;
export const contentType = ogContentType;

const portrait = await readFile(join(process.cwd(), "public", profile.photo.src), "base64");
const portraitSrc = `data:image/jpeg;base64,${portrait}`;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 36,
          width: "100%",
          height: "100%",
          padding: "56px 72px 60px",
          background: ogColors.bg,
        }}
      >
        <OgHeader />

        <div style={{ display: "flex", flex: 1, gap: 72 }}>
          <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", paddingBottom: 12 }}>
              <div
                style={{
                  fontFamily: "Instrument Serif",
                  fontSize: 120,
                  lineHeight: 0.95,
                  letterSpacing: -2.5,
                  color: ogColors.ink,
                }}
              >
                {profile.name}
              </div>
              <div
                style={{
                  marginTop: 18,
                  fontFamily: "Instrument Serif",
                  fontStyle: "italic",
                  fontSize: 58,
                  color: ogColors.accent,
                }}
              >
                {profile.title}
              </div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  columnGap: 14,
                  rowGap: 4,
                  marginTop: 24,
                  fontFamily: "Instrument Sans",
                  fontSize: 26,
                  color: ogColors.muted,
                }}
              >
                {profile.stackLine.map((item, i) => (
                  <div key={item} style={{ display: "flex", gap: 14 }}>
                    <span>{item}</span>
                    {i < profile.stackLine.length - 1 && <span style={{ color: ogColors.lineStrong }}>·</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", position: "relative", width: 318, height: 424 }}>
            <div
              style={{
                position: "absolute",
                left: 16,
                top: 16,
                width: 300,
                height: 400,
                borderRadius: 22,
                background: ogColors.accent,
              }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain <img> */}
            <img
              src={portraitSrc}
              alt=""
              width={300}
              height={400}
              style={{ borderRadius: 22, objectFit: "cover", border: `1px solid ${ogColors.line}` }}
            />
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [...ogFonts] },
  );
}
