import path from "node:path";
import type { NextConfig } from "next";

// Use process.cwd() so resolution stays in the project dir (where you run npm run dev)
// __dirname can point to a parent when lockfiles exist above (e.g. C:\Users\morkv\code)
const projectRoot = path.resolve(process.cwd());

const nextConfig: NextConfig = {
  turbopack: {
    root: projectRoot,
  },
  // Ensure Webpack (build) also uses project root for module resolution
  webpack: (config, { isServer }) => {
    config.resolve ??= {};
    config.resolve.modules = [path.join(projectRoot, "node_modules"), "node_modules"];
    return config;
  },
};

export default nextConfig;
