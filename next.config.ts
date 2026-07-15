import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // All images are local marketing assets that never change per-deploy.
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
