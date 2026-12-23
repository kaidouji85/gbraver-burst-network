import path from "node:path";
import { fileURLToPath } from "node:url";

import { defineConfig } from "vite";

const projectDirectory = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  ssr: {
    noExternal: true,
  },
  build: {
    ssr: path.resolve(projectDirectory, "src/match-making-polling.ts"),
    rollupOptions: {
      output: {
        format: "cjs",
        entryFileNames: "match-making-polling.js",
        inlineDynamicImports: true,
      },
    },
    outDir: ".build",
    target: "node24",
  },
});
