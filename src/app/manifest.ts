import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shiva Jadaun Portfolio",
    short_name: "Shiva",
    start_url: "/",
    display: "standalone",
    background_color: "#000319",
    theme_color: "#000319",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
