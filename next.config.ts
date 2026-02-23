import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone", // needed for Docker: minimal self-contained build
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "rickandmortyapi.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
