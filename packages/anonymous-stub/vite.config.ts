import { defineConfig } from "vite";

export default defineConfig({
  optimizeDeps: {
    include: ["@gbraver-burst-network/anonymous-browser-sdk"],
  },
  server: {
    host: "0.0.0.0",
    port: 8080,
  },
  build: {
    outDir: "build",
    commonjsOptions: {
      include: [/node_modules/, /\/lib\/.*\.js$/],
      transformMixedEsModules: true,
    },
  },
});
