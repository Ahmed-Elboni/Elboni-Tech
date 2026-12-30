import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel handles Next.js builds natively — no standalone output needed
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Allow images from Unsplash if ever needed
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
