import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // The project list lives on the home page; a trimmed URL should still land on it.
    return [
      { source: "/:locale(en|km)/projects", destination: "/:locale#projects", permanent: false },
    ];
  },
};

export default nextConfig;
