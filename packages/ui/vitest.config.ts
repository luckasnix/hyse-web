import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

const vitestConfig = defineConfig({
  optimizeDeps: {
    include: ["vitest-browser-react/pure"],
  },
  test: {
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [{ browser: "chromium" }],
    },
    coverage: {
      include: ["src/**/*.{ts,tsx}"],
    },
  },
});

export default vitestConfig;
