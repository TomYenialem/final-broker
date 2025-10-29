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
  // Optimize performance
  compress: true,
  poweredByHeader: false,
  // Generate ETags for better caching
  generateEtags: true,
  // SWC minification is enabled by default in Next.js 13+
};

export default nextConfig;
