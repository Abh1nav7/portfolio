import type { NextConfig } from "next";
import { existsSync } from "node:fs";
import { homepage } from "./package.json";

const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages ? new URL(homepage).pathname.replace(/\/$/, "") : "";
const resume = "/resume/AbhinavDadwal.pdf";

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
    NEXT_PUBLIC_RESUME_URL: existsSync("public" + resume) ? basePath + resume : "",
  },
  devIndicators: false,
  poweredByHeader: false,
  experimental: { cpus: 2, useTypeScriptCli: false, workerThreads: true, webpackBuildWorker: false },
};
export default config;
