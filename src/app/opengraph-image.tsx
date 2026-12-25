import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { hero, site } from "@/content/site";
import { createImage, imageColors } from "@/lib/generated-image";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const photo = await readFile(join(process.cwd(), "public/images/hero.jpg"), "base64");

const OpenGraphImage = () =>
  createImage(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: imageColors.ivory,
        color: imageColors.espresso,
      }}
    >
      <div
        style={{
          width: 680,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
        }}
      >
        <div style={{ fontSize: 44 }}>{site.name}</div>
        <div style={{ fontSize: 92, lineHeight: 1, letterSpacing: -2 }}>{hero.title}</div>
        <div style={{ fontSize: 34, color: imageColors.bronze }}>
          {`Event host and organizer in ${site.city}`}
        </div>
      </div>
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img
        src={`data:image/jpeg;base64,${photo}`}
        width={520}
        height={630}
        style={{ objectFit: "cover", objectPosition: "25% 50%" }}
      />
    </div>,
    size,
  );

export default OpenGraphImage;
