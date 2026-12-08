import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Only the Docker image needs the self-contained server; Vercel uses its own output.
  output: process.env.BUILD_STANDALONE === "true" ? "standalone" : undefined,
  // Lets a phone on the home network open the dev server (dev only; ignored in builds).
  allowedDevOrigins: ["192.168.*.*"],
  // Hero films and posters carry a content hash in their names (hero-desktop.77cdb5c4.mp4),
  // so a browser may keep them for a year: a new cut gets a new name.
  async headers() {
    return [
      {
        source: "/video/:file*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
