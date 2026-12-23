import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: { BUILD_DATE: new Date().toISOString() },
  // German is served without a prefix, from the same routes as the other languages
  async redirects() {
    return [
      { source: "/de", destination: "/", permanent: true },
      { source: "/de/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/de" },
        { source: "/:page(about|team|demos|impressum|datenschutz|quote)", destination: "/de/:page" },
        { source: "/demos/:slug", destination: "/de/demos/:slug" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  images: {
    // 90 keeps small UI text legible in portfolio screenshots
    qualities: [75, 90],
  },
};

export default nextConfig;
