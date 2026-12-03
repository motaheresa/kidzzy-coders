import type { NextConfig } from "next";

/* The only public address. Every other host that reaches the app is sent here permanently. */
const CANONICAL = "https://kidzzy-coders.com";
const OTHER_HOSTS = ["www.kidzzy-coders.com", "kidzzy-coders.vercel.app"];

const nextConfig: NextConfig = {
  /* Builds a self-contained server (.next/standalone/server.js) that the VPS runs under PM2. */
  output: "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return OTHER_HOSTS.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: `${CANONICAL}/:path*`,
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
