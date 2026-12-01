import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

/*
 * The default share image (1200×630) for the homepage and any page without its own:
 * the black-and-white portrait on the left, shown whole at full height (never cropped),
 * and the name and line on the right, on the site's warm white. Case studies and
 * photography series use their own images instead.
 */
export { shareAlt } from "./shareAlt";
export const shareSize = { width: 1200, height: 630 };

const file = (...p: string[]) => fs.readFileSync(path.join(process.cwd(), ...p));

export function shareImage() {
  // A downscaled copy of the About portrait (same frame and tones), 1130×1260.
  const portrait = `data:image/jpeg;base64,${file("public/images/portrait/portrait-share.jpg").toString("base64")}`;
  const h = shareSize.height;
  const w = Math.round((h * 1130) / 1260); // 565: the portrait's own proportions at full height

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F7F6F2", color: "#202020" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={portrait} width={w} height={h} alt="" style={{ width: w, height: h }} />
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 64px 0 60px",
          }}
        >
          <div style={{ fontFamily: "Cormorant", fontWeight: 400, fontSize: 76, lineHeight: 1, letterSpacing: -0.5 }}>
            Nathan Minetti
          </div>
          <div style={{ width: 72, height: 1, background: "#202020", margin: "34px 0 30px" }} />
          <div style={{ fontFamily: "Inter", fontWeight: 400, fontSize: 36, lineHeight: 1.35, color: "#3a3a36" }}>
            Brand partnerships, from the first call to the finished work.
          </div>
        </div>
      </div>
    ),
    {
      ...shareSize,
      fonts: [
        {
          name: "Cormorant",
          data: file("node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff"),
          weight: 400,
          style: "normal",
        },
        { name: "Inter", data: file("node_modules/@fontsource/inter/files/inter-latin-400-normal.woff"), weight: 400, style: "normal" },
      ],
    },
  );
}
