import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: ".next-generated",
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: process.cwd() },
};

export default nextConfig;
