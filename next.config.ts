import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "udemy-backend.test",
        pathname: "/storage/**",
      },
    ],
  },
};

export default nextConfig;
