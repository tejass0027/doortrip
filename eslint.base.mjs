// Shared ESLint rules for every workspace. Each workspace has its own
// eslint.config.mjs that imports this file (ESLint 10 uses the nearest config).
import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export const ignores = globalIgnores([
  "**/node_modules/**",
  "**/.next/**",
  "**/.expo/**",
  "**/.turbo/**",
  "**/dist/**",
  "**/coverage/**",
  "**/playwright-report/**",
  "**/test-results/**",
  "**/next-env.d.ts",
  "**/expo-env.d.ts",
]);

export const rules = {
  // Spec: no `any` without a comment explaining why. Disable per line with a reason:
  //   // eslint-disable-next-line @typescript-eslint/no-explicit-any -- <why>
  "@typescript-eslint/no-explicit-any": "error",
  "@typescript-eslint/consistent-type-imports": ["error", { fixStyle: "inline-type-imports" }],
  "@typescript-eslint/no-unused-vars": [
    "error",
    { argsIgnorePattern: "^_", varsIgnorePattern: "^_", caughtErrorsIgnorePattern: "^_" },
  ],
  eqeqeq: ["error", "always"],
  "no-console": ["warn", { allow: ["warn", "error"] }],
};

export default defineConfig([
  ignores,
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: { globals: { ...globals.node } },
    linterOptions: { reportUnusedDisableDirectives: "error" },
    rules,
  },
]);
