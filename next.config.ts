import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'wp-api.bluewave.fr',
      },
    ],
  },
};

export default nextConfig;
