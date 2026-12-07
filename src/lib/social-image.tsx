import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const socialImage = (
  title = "Homes from India’s leading developers",
  subtitle = "Discover, compare and shortlist landmark residences.",
) =>
  new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
        padding: "72px 80px",
        color: "#f7f3e9",
        background: "linear-gradient(135deg, #0d2823 0%, #14302a 58%, #21483f 100%)",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -40,
          bottom: -90,
          display: "flex",
          alignItems: "flex-end",
          gap: 18,
          opacity: 0.22,
        }}
      >
        {[220, 340, 275, 440, 315].map((height, index) => (
          <div
            key={height}
            style={{
              width: index === 3 ? 150 : 110,
              height,
              border: "3px solid #d8b77a",
              background: index === 3 ? "#d8b77a" : "transparent",
            }}
          />
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        {/* ImageResponse embeds the local icon into the generated social preview. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" width={64} height={64} src={`data:image/png;base64,${readFileSync(join(process.cwd(), "src/app/icon.png")).toString("base64")}`} style={{ borderRadius: 10 }} />
        <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 7 }}>INVESTGRO</div>
      </div>
      <div style={{ display: "flex", maxWidth: 900, flexDirection: "column" }}>
        <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.04 }}>{title}</div>
        <div style={{ marginTop: 28, color: "#ddd5c7", fontSize: 27 }}>{subtitle}</div>
      </div>
      <div style={{ color: "#d8b77a", fontSize: 18, letterSpacing: 2 }}>NOIDA · GREATER NOIDA · GHAZIABAD · YAMUNA EXPRESSWAY · MOHALI</div>
    </div>,
    { width: 1200, height: 630 },
  );
