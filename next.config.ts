import type { NextConfig } from "next";

// GitHub Pages serves this repo from /autojukti-website, so the deploy
// workflow sets NEXT_PUBLIC_BASE_PATH. On Vercel/local it stays empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: Boolean(basePath),
};

export default config;
