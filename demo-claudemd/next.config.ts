import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Não gerar AGENTS.md / CLAUDE.md automaticamente no `next dev`
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
