import { ImageResponse } from "next/og";

import { projects } from "@/data";

export const alt = "Shiva Jadaun, AI/ML and backend portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const projectNames = projects.slice(0, 3).map((project) => project.title.split(" ")[0]);

  return new ImageResponse(
    (
      <div
        style={{
          boxSizing: "border-box",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "64px 72px",
          backgroundColor: "#000319",
          backgroundImage:
            "radial-gradient(circle at 85% 12%, rgba(203, 172, 249, 0.24), transparent 34%), linear-gradient(rgba(203, 172, 249, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(203, 172, 249, 0.06) 1px, transparent 1px)",
          backgroundSize: "auto, 40px 40px, 40px 40px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              letterSpacing: "-4px",
              lineHeight: 1.05,
            }}
          >
            Shiva Jadaun
          </div>
          <div style={{ color: "#CBACF9", fontSize: 40, fontWeight: 600 }}>
            AI, backend and robotics
          </div>
          <div style={{ color: "#B7BED1", fontSize: 28 }}>
            B.Tech Electrical Engineering | MNNIT Allahabad
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            marginTop: "auto",
          }}
        >
          {projectNames.map((name) => (
            <div
              key={name}
              style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid rgba(203, 172, 249, 0.45)",
                borderRadius: 999,
                backgroundColor: "rgba(203, 172, 249, 0.1)",
                color: "#E6D9FF",
                fontSize: 28,
                padding: "12px 24px",
              }}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
