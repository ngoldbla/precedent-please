import { defineConfig } from "vitest/config";

// Engine tests are pure TypeScript (no JSX/CSS), so no plugins needed here.
export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    include: ["src/**/*.test.ts", "scripts/**/*.test.ts"],
  },
});
