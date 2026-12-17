import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/unit/**/*.test.ts"],
    environment: "node",
    setupFiles: ["tests/unit/setup.ts"],
    testTimeout: 30_000,
    env: { DATABASE_URL: "memory://", NODE_ENV: "test" },
  },
  resolve: {
    tsconfigPaths: true,
    alias: { "server-only": new URL("./tests/unit/empty.ts", import.meta.url).pathname },
  },
});
