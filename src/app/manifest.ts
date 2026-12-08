import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MyHome - Manajemen Rumah Tangga",
    short_name: "MyHome",
    description: "Catat stok dapur, belanja bulanan, tagihan, dan perawatan rumah.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f3ee",
    theme_color: "#fde047",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
