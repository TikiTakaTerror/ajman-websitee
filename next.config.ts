import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/ajman-websitee",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
