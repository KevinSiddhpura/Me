import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kevin Siddhpura",
    short_name: "Kevin",
    description: "Apps, websites and tools built by Kevin Siddhpura.",
    start_url: "/",
    display: "standalone",
    background_color: "#eef1ed",
    theme_color: "#eef1ed",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
