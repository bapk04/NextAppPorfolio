import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Prevent Next.js from inferring a parent workspace root when multiple
  // lockfiles exist. Use the current project directory as the tracing root.
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
