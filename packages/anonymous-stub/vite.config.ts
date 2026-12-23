import { defineConfig } from "vite";

export default defineConfig({
  root: "src",
  server: {
    host: "0.0.0.0",
    port: 8080,
  },
  build: {
    outDir: "../build",
    emptyOutDir: true,
    commonjsOptions: {
      include: [/node_modules/, /\/lib\/.*\.js$/],
      transformMixedEsModules: true,
    },
  },
});
