import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: the site mark, light on ink, sized for iOS's rounded mask. */
export default function AppleIcon() {
  const stroke = 7;
  const line = "#e6eaf0";
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: "#0f172a",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 104,
            height: 104,
            border: `${stroke}px solid ${line}`,
            borderRadius: 26,
            overflow: "hidden",
          }}
        >
          <div style={{ display: "flex", flex: 1, borderBottom: `${stroke}px solid ${line}` }}>
            <div style={{ width: "58%", height: "100%", background: "#2dd4bf" }} />
          </div>
          <div style={{ display: "flex", flex: 1, borderBottom: `${stroke}px solid ${line}` }} />
          <div style={{ display: "flex", flex: 1 }} />
        </div>
      </div>
    ),
    size,
  );
}
