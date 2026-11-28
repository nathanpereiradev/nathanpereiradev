import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { profile, ui } from "@/data";

export const alt = `${profile.name}, ${profile.title.pt}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Cores de `@theme` (globals.css): o ImageResponse não lê variáveis CSS. */
const COLORS = {
  bg: "#0D0D0D",
  fg: "#F4F4F2",
  muted: "rgba(244,244,242,0.6)",
  accent: "#F04E2A",
  line: "rgba(255,255,255,0.1)",
};

/** Fonte lida do disco (sem fetch no build); TTF estático, pois o satori não lê woff2. */
async function loadDisplayFont(): Promise<ArrayBuffer | null> {
  try {
    const file = await readFile(path.join(process.cwd(), "src/app/_fonts/PlusJakartaSans-SemiBold.ttf"));
    return file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const font = await loadDisplayFont();
  const host = new URL(profile.site).hostname;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: COLORS.bg,
          color: COLORS.fg,
          fontFamily: font ? "Jakarta" : "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: COLORS.accent }}>{`// ${profile.title.pt}`}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 148, lineHeight: 0.9, letterSpacing: "-0.04em" }}>{profile.name}</div>
          <div style={{ marginTop: 32, fontSize: 36, color: COLORS.muted }}>{ui.seo.ogTagline.pt}</div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingTop: 24,
            borderTop: `1px solid ${COLORS.line}`,
            fontSize: 24,
            color: COLORS.muted,
          }}
        >
          <span>{host}</span>
          <span>{profile.contact.availability.pt}</span>
        </div>
      </div>
    ),
    { ...size, fonts: font ? [{ name: "Jakarta", data: font, weight: 600, style: "normal" }] : [] },
  );
}
