import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.googleusercontent.com', // For images hosted on Google services
        port: '',
        pathname: '**',
      },
      // Add other remote patterns if you have images from other external sources
    ],
  },
};

export default nextConfig;
