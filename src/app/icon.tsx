import { createImage, imageColors } from "@/lib/generated-image";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

const Icon = () =>
  createImage(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: imageColors.espresso,
        color: imageColors.champagne,
        fontSize: 88,
      }}
    >
      P
    </div>,
    size,
  );

export default Icon;
