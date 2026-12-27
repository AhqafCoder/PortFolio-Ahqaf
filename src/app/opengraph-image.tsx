import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Ahqaf Ali — Full-stack Developer & R&D Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const photo = await readFile(path.join(process.cwd(), "public", "me.jpg"));
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#0d0e0e",
          color: "#f5f4ef",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", marginBottom: 56 }}>
          <img
            width={140}
            height={140}
            src={"data:image/jpeg;base64," + photo.toString("base64")}
            alt=""
            style={{ objectFit: "cover", objectPosition: "50% 61%", borderRadius: 28 }}
          />
          <div style={{ display: "flex", flexDirection: "column", marginLeft: 40 }}>
            <div style={{ fontWeight: 700, fontSize: 88, letterSpacing: -4 }}>Ahqaf Ali</div>
            <div style={{ color: "#b5b7b4", fontSize: 37 }}>
              Full-stack Developer &amp; R&amp;D Engineer
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            paddingTop: 38,
            borderTop: "1px dashed #464645",
            fontSize: 29,
            justifyContent: "space-between",
          }}
        >
          <span>Web platforms, robotics and autonomous flight</span>
          <span style={{ color: "#ffb16f" }}>ahqafali.dev</span>
        </div>
      </div>
    ),
    size,
  );
}
