import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "garagedoorsolutionsottawa.ca",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.garagedoorsolutionsottawa.ca",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
