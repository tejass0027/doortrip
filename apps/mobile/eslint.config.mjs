import { defineConfig, globalIgnores } from "eslint/config";
import expoConfig from "eslint-config-expo/flat.js";
import { ignores, rules } from "../../eslint.base.mjs";

export default defineConfig([
  ignores,
  globalIgnores([".expo/**", "dist/**", "*.config.js", "expo-env.d.ts", "nativewind-env.d.ts"]),
  ...expoConfig,
  {
    // eslint-plugin-react's "detect" calls an API ESLint 10 removed. Pinning the version
    // skips detection. Revisit once eslint-plugin-react supports ESLint 10.
    settings: { react: { version: "19.3" } },
  },
  {
    // The typescript-eslint plugin that eslint-config-expo registers only covers TS files.
    files: ["**/*.{ts,tsx}"],
    linterOptions: { reportUnusedDisableDirectives: "error" },
    rules,
  },
]);
