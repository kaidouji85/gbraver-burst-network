import path from "node:path";

import { defineConfig } from "vite";

/** monorepoプロジェクトルートの絶対パス */
const projectDirectory = import.meta.dirname;

/** vite設定 */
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
