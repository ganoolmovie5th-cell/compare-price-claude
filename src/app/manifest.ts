import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Compare Price",
    short_name: "Compare Price",
    description: "Bandingkan harga produk yang sama di Tokopedia, Shopee, TikTok Shop, Lazada dan Blibli.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafaf9",
    theme_color: "#1d4ed8",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
