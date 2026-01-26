import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '6ps.si',
        pathname: '/avatars/**',
      },
    ],
  },
};

export default nextConfig;
