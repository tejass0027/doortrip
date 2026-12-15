// Writes generated/tokens.css (web, Tailwind v4) and generated/theme.json (mobile, NativeWind).
// Run with: pnpm tokens
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildThemeJson, buildTokensCss } from "../src/build";

const outDir = resolve(dirname(fileURLToPath(import.meta.url)), "..", "generated");
mkdirSync(outDir, { recursive: true });

writeFileSync(resolve(outDir, "tokens.css"), buildTokensCss());
writeFileSync(resolve(outDir, "theme.json"), buildThemeJson());

process.stdout.write(`Wrote ${outDir}\\tokens.css and theme.json\n`);
