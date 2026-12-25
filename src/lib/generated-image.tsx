import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { ReactElement } from "react";

const serif = await readFile(join(process.cwd(), "src/assets/CormorantGaramond-Medium.ttf"));

export const imageColors = { ivory: "#fbf7f0", espresso: "#2e231c", bronze: "#80602f", champagne: "#d3b680" };

export const createImage = (element: ReactElement, size: { width: number; height: number }) =>
  new ImageResponse(element, {
    ...size,
    fonts: [{ name: "Cormorant Garamond", data: serif, style: "normal", weight: 500 }],
  });
