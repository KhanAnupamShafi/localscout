import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const projectDir = path.dirname(fileURLToPath(import.meta.url));
const monorepoRoot = path.join(projectDir, "../..");

const nextConfig: NextConfig = {
  outputFileTracingRoot: monorepoRoot,
  turbopack: {
    root: monorepoRoot,
  },
  experimental: {
    // TypeScript 7 removed the JS compiler API; use the CLI for build-time checks.
    useTypeScriptCli: true,
  },
};

export default nextConfig;
