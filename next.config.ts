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
  // Enable SWC minification for faster builds
  swcMinify: true,
};

export default nextConfig;
