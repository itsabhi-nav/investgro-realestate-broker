import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() { return [{ source: "/privacy", destination: "/privacy-policy", permanent: true }]; },
  reactCompiler: true,
  images: { formats: ["image/avif", "image/webp"] },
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
