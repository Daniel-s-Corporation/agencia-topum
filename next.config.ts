import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Only the Docker image needs the self-contained server; Vercel uses its own output.
  output: process.env.BUILD_STANDALONE === "true" ? "standalone" : undefined,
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
