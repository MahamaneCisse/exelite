import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Exelite",
    short_name: "Exelite",
    description: "Agence de Communication Digitale au Mali",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#e14241",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
