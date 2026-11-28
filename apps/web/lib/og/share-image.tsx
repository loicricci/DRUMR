import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Branded share image, one per public page (FR-009, NFR-015, UXD-12):
// Night ground with the og-share render, the on-dark logo, the page title and
// a one-line description. Rendered once at build time.
export const shareImageSize = { width: 1200, height: 630 };
export const shareImageContentType = "image/png";

// Night tokens from brand/tokens.json (color-dark).
const night = {
  background: "#04140d",
  text: "#f5f5f7",
  muted: "#a3b8ad",
  accent: "#5fd39a",
};

const fontFile = (pkg: string, file: string) =>
  readFile(join(process.cwd(), "node_modules", "@fontsource", pkg, "files", file));

export async function renderShareImage({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  const [background, inter400, inter600, hanken600] = await Promise.all([
    readFile(join(process.cwd(), "lib", "og", "og-share.jpg")),
    fontFile("inter", "inter-latin-400-normal.woff"),
    fontFile("inter", "inter-latin-600-normal.woff"),
    fontFile("hanken-grotesk", "hanken-grotesk-latin-600-normal.woff"),
  ]);
  const backgroundSrc = `data:image/jpeg;base64,${background.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: night.background,
          fontFamily: "Inter",
          color: night.text,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={backgroundSrc}
          width={1200}
          height={630}
          alt=""
          style={{ position: "absolute", top: 0, left: 0, opacity: 0.85 }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage: `linear-gradient(90deg, ${night.background} 0%, rgba(4,20,13,0.86) 55%, rgba(4,20,13,0.2) 100%)`,
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 72px",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width="48" height="48" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="19" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1" />
              <circle cx="20" cy="20" r="14" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="0.75" />
              <path
                d="M12 20C12 15.5817 15.5817 12 20 12C24.4183 12 28 15.5817 28 20C28 24.4183 24.4183 28 20 28"
                stroke={night.accent}
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <circle cx="20" cy="20" r="2.5" fill={night.text} />
              <path
                d="M20 8V10M20 30V32M8 20H10M30 20H32"
                stroke={night.muted}
                strokeOpacity="0.35"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </svg>
            <span
              style={{
                fontFamily: "Hanken Grotesk",
                fontSize: 36,
                letterSpacing: "-0.03em",
              }}
            >
              DrumR
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: 760 }}>
            <span style={{ fontSize: 28, fontWeight: 600, color: night.accent }}>
              {eyebrow}
            </span>
            <span
              style={{
                marginTop: 16,
                fontSize: 76,
                fontWeight: 600,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
              }}
            >
              {title}
            </span>
            <span
              style={{
                marginTop: 24,
                fontSize: 28,
                lineHeight: 1.38,
                color: night.muted,
              }}
            >
              {description}
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...shareImageSize,
      fonts: [
        { name: "Inter", data: inter400, weight: 400, style: "normal" },
        { name: "Inter", data: inter600, weight: 600, style: "normal" },
        { name: "Hanken Grotesk", data: hanken600, weight: 600, style: "normal" },
      ],
    }
  );
}
