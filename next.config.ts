import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: { BUILD_DATE: new Date().toISOString() },
  images: {
    // 90 keeps small UI text legible in portfolio screenshots
    qualities: [75, 90],
  },
};

export default nextConfig;
