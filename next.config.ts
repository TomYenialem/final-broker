import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["localhost"],
    unoptimized: true, // For static assets
  },
  assetPrefix: process.env.NODE_ENV === "production" ? "" : "",
  trailingSlash: false,
  experimental: {
    optimizeCss: true,
  },
};

export default nextConfig;
