import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.paceassemblytools.com",
        pathname: "/images/mountz/torque-analyzers/**",
      },
      {
        protocol: "https",
        hostname: "www.paceassemblytools.com",
        pathname: "/images/mountz/torque-sensors/**",
      },
      {
        protocol: "https",
        hostname: "conos.com.tw",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "5.imimg.com",
        pathname: "/data5/SELLER/**",
      },
    ],
  },
};

export default nextConfig;
