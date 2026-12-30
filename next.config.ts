import type { NextConfig } from "next";
import { homepage } from "./package.json";

const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages ? new URL(homepage).pathname.replace(/\/$/, "") : "";

const config: NextConfig = {
  basePath,
  ...(pages && {
    output: "export",
    trailingSlash: true,
    images: { unoptimized: true },
  }),
  env: {
    ...(pages && { SITE_URL: homepage }),
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  devIndicators: false,
  poweredByHeader: false,
  experimental: { cpus: 2, useTypeScriptCli: false, workerThreads: true, webpackBuildWorker: false },
};
export default config;
