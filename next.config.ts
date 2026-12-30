import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  experimental: { cpus: 2, useTypeScriptCli: false, workerThreads: true, webpackBuildWorker: false },
};
export default config;
