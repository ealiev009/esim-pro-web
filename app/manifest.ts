import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ESIM PRO",
    short_name: "ESIM PRO",
    description: "Travel eSIM for 200+ countries",
    start_url: "/",
    display: "standalone",
    background_color: "#0F141A",
    theme_color: "#0F141A",
    lang: "ru",
  };
}
