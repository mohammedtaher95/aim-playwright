// eslint.config.js
import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import globals from "globals";
import playwright from "eslint-plugin-playwright";
import tsParser from "@typescript-eslint/parser";

export default defineConfig([
  {
    linterOptions: {
      noInlineConfig: false,
    },
  },
  // 1. Ignore build folders globally
  globalIgnores(["dist/**", "node_modules/**"]),

  // 2. Apply recommended JavaScript rules
  {
    files: ["**/*.{js,mjs,cjs}", "pages/**/*.{js,mjs,cjs}"],
    plugins: { js, playwright },
    extends: ["js/recommended"],
    languageOptions: {
      globals: {
        ...globals.browser, // or globals.node
      },
    },
    rules: {
      "no-unused-vars": "warn",
      "no-console": "off",
      camelcase: "error",
      "max-lines": [
        "error",
        { max: 300, skipBlankLines: true, skipComments: true },
      ],
      "max-lines-per-function": [
        "error",
        { max: 50, skipBlankLines: true, skipComments: true },
      ],
      complexity: ["error", { max: 10 }],
      "playwright/no-wait-for-timeout": "off",
    },
  },
  {
    files: ["tests/**/*.spec.{ts,tsx}"],
    plugins: { js, playwright },
    languageOptions: { parser: tsParser },
    extends: ["js/recommended"],
    rules: {
      "playwright/no-wait-for-timeout": "error",
      "playwright/expect-expect": "off",
      "playwright/no-skipped-tests": "off",
    },
  },
]);
