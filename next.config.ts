import type { NextConfig } from "next";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

// Apps live at apps/<name>/ inside a parent directory that has its own
// package-lock.json for the verification tooling. Without pinning the root,
// every build prints a "Detected additional lockfiles" warning and Turbopack
// can infer the wrong workspace root. The operator is non-technical - a build
// that prints warnings reads as a build that went wrong.
const here = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: {
    root: here,
  },
};

export default nextConfig;
