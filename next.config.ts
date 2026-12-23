import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: { BUILD_DATE: new Date().toISOString() },
  // English is served without a prefix, from the same routes as the other languages
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/en" },
        { source: "/:page(about|team|demos|impressum|datenschutz|quote)", destination: "/en/:page" },
        { source: "/demos/:slug", destination: "/en/demos/:slug" },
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
