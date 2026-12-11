import type { NextConfig } from "next";

// NEXT_DIST_DIR lets a production build run beside a live `next dev`
// server (which rewrites the default .next folder) without corrupting it.
const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
};

export default nextConfig;
