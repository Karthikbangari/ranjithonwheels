import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // His photographs are kept at 4K; each screen is sent only the size it needs.
  experimental: { globalNotFound: true },
  images: { deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2560, 3840], qualities: [75, 85], minimumCacheTTL: 31536000 },
  async redirects() {
    return [
      { source: "/donate", destination: "/support", permanent: true },
      { source: "/book", destination: "/story", permanent: true },
      { source: "/te/book", destination: "/te/story", permanent: true },
      { source: "/about", destination: "/story", permanent: true },
      { source: "/stories", destination: "/journey", permanent: true },
      { source: "/stories/:slug", destination: "/journey/:slug", permanent: true },
      { source: "/support/:result(success|cancel)", destination: "/support", permanent: true },
    ];
  },
};

export default nextConfig;
