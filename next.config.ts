import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Turbopack config must be at the top level in Next.js 16 (NOT under experimental).
  //
  // Root cause of the "Can't resolve 'tailwindcss' in 'C:\Pathum'" error:
  //   Turbopack walks UP the filesystem looking for a package.json context.
  //   Because C:\Pathum (the parent of this project) has no package.json,
  //   Turbopack uses it as the resolution base and then can't find node_modules.
  //
  // Fixes:
  //   1. `root` – pins Turbopack's project root to THIS directory so all
  //      module resolution starts here, not from the parent folder.
  //   2. `resolveAlias` – direct hard alias for tailwindcss as a safety net.
  turbopack: {
    root: path.resolve(__dirname),
    resolveAlias: {
      tailwindcss: path.resolve(__dirname, "node_modules/tailwindcss/index.css"),
    },
  },
};

export default nextConfig;
