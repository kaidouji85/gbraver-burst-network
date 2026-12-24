import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    globals: true,
    include: ["test/**/*.test.ts"],
    maxWorkers: 1,
    testTimeout: 30_000,
    coverage: {
      reportsDirectory: "coverage",
      reporter: [["lcov", { projectRoot: "../../" }]],
    },
  },
});
