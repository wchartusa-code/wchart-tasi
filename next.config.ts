import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ["lightweight-charts"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "sahmk.sa" },
    ],
  },
};

export default nextConfig;
