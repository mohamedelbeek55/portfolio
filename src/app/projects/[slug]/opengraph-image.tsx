import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import {
  caseStudySlugs,
  getProject,
  layerLabels,
  type ProjectLayers,
} from "@/data/projects";
import { OgHeader, OgLayersRule, ogColors, ogContentType, ogFonts, ogLayerMarker, ogSize } from "@/lib/og";

type SlugParams = { slug: string };

export function generateStaticParams() {
  return caseStudySlugs().map((slug) => ({ slug }));
}

/** One card per project, with alt text that names it. */
export async function generateImageMetadata({ params }: { params: Promise<SlugParams> | SlugParams }) {
  const { slug } = await params;
  const project = getProject(slug);
  return [
    {
      id: "card",
      alt: project
        ? `${project.title}: case study by ${profile.name}. ${project.tagline}`
        : `${profile.name}, ${profile.title}`,
      size: ogSize,
      contentType: ogContentType,
    },
  ];
}

const layerOrder: (keyof ProjectLayers)[] = ["interface", "api", "data"];

export default async function Image({ params }: { params: Promise<SlugParams> }) {
  const { slug } = await params;
  const project = getProject(slug);
  // The page itself 404s for these; the image falls back to the plain name card.
  const title = project?.title ?? profile.name;
  const rows = layerOrder.filter((layer) => project?.layers?.[layer]?.length);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "60px 72px 64px",
          background: ogColors.bg,
        }}
      >
        <OgHeader name={profile.name} />

        <div style={{ display: "flex", flexDirection: "column" }}>
          {project?.badge && (
            <div style={{ fontFamily: "Instrument Sans", fontSize: 24, color: ogColors.accent }}>
              {project.badge}
            </div>
          )}
          <div
            style={{
              marginTop: 10,
              fontFamily: "Instrument Serif",
              fontSize: 96,
              lineHeight: 1,
              letterSpacing: -2,
              color: ogColors.ink,
            }}
          >
            {title}
          </div>
          {project && (
            <div
              style={{
                marginTop: 20,
                maxWidth: 940,
                fontFamily: "Instrument Sans",
                fontSize: 28,
                lineHeight: 1.4,
                color: ogColors.muted,
              }}
            >
              {project.tagline}
            </div>
          )}
        </div>

        {rows.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {rows.map((layer) => (
              <div key={layer} style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <div style={{ width: 36, height: 5, borderRadius: 3, background: ogLayerMarker[layer] }} />
                <div
                  style={{
                    width: 130,
                    fontFamily: "Instrument Sans",
                    fontWeight: 600,
                    fontSize: 22,
                    color: ogColors.ink,
                  }}
                >
                  {layerLabels[layer]}
                </div>
                <div
                  style={{
                    flex: 1,
                    fontFamily: "Instrument Sans",
                    fontSize: 22,
                    color: ogColors.muted,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {project?.layers?.[layer]?.[0]}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <OgLayersRule />
        )}
      </div>
    ),
    { ...ogSize, fonts: [...ogFonts] },
  );
}
