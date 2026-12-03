import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the "N" dev-mode indicator (it only appears in `next dev`)
  devIndicators: false,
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
