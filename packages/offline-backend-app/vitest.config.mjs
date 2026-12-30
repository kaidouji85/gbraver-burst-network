import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    globals: true,
    include: ["test/**/*.test.ts"],
    coverage: {
      enabled: true,
      reportsDirectory: "coverage",
      reporter: [["lcov", { projectRoot: "../../" }], "text", "text-summary"],
    },
  },
});
