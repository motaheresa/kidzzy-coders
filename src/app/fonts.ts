import localFont from "next/font/local";

/* Self-hosted (no request to Google at runtime), subset to Arabic + Latin, swapped in without blocking text. */

export const marhey = localFont({
  variable: "--font-marhey",
  display: "swap",
  src: [
    { path: "../fonts/marhey-arabic-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/marhey-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/marhey-arabic-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/marhey-latin-400-normal.woff2", weight: "400", style: "normal" },
  ],
  fallback: ["Segoe UI", "Tahoma", "sans-serif"],
});

export const readex = localFont({
  variable: "--font-readex",
  display: "swap",
  src: [
    { path: "../fonts/readex-pro-arabic-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/readex-pro-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/readex-pro-arabic-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/readex-pro-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/readex-pro-arabic-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/readex-pro-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  fallback: ["Segoe UI", "Tahoma", "sans-serif"],
});

export const handjet = localFont({
  variable: "--font-handjet",
  display: "swap",
  preload: false,
  src: [
    { path: "../fonts/handjet-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/handjet-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  fallback: ["ui-monospace", "monospace"],
});
