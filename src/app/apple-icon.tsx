import { ImageResponse } from "next/og";

export const alt = "Shiva Jadaun monogram";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 40,
          background: "#000319",
          color: "#CBACF9",
          fontFamily: "sans-serif",
          fontSize: 138,
          fontWeight: 700,
          lineHeight: 1,
        }}
      >
        S
      </div>
    ),
    size,
  );
}
