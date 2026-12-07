import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Portisoft",
    short_name: "Portisoft",
    lang: "tr",
    start_url: "/",
    display: "browser", // Tanıtım sitesi uygulama olarak kurulmasın; uygulama otel.portisoft.com'dan kurulur
    background_color: "#e8480c",
    theme_color: "#e8480c",
    icons: [{ src: "/icon.svg", type: "image/svg+xml", sizes: "any" }, { src: "/logo.png", type: "image/png", sizes: "512x512" }],
  };
}
