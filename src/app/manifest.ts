import type { MetadataRoute } from "next";
import { site } from "@/shared/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.nameAr} - ${site.name}`,
    short_name: site.nameAr,
    description: site.description,
    lang: "ar",
    dir: "rtl",
    start_url: "/",
    display: "standalone",
    background_color: "#fdfbff",
    theme_color: "#7828e7",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
