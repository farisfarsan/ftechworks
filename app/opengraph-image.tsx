import { readFileSync } from "fs";
import { join } from "path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Read at build time (static export), inlined as a data URI for Satori.
const mark = `data:image/png;base64,${readFileSync(join(process.cwd(), "public/logo-light.png")).toString("base64")}`;

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
          background: "#892be1",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mark} width={640} height={146} alt="" />
        <div
          style={{
            fontSize: 52,
            fontWeight: 700,
            color: "#f4f5ef",
            letterSpacing: -1,
            display: "flex",
          }}
        >
          We build digital experiences that scale.
        </div>
      </div>
    ),
    { ...size }
  );
}
