// NativeWind 4 runs on Tailwind 3 (the web app runs Tailwind 4). Both read the same design
// tokens: packages/tokens generates theme.json, and this file hands it to Tailwind.
// Only DoorTrip tokens exist: no default palette, no default radii.
const tokens = require("@doortrip/tokens/theme.json");

/** @type {import('tailwindcss').Config} */
module.exports = {
  // "class" because NativeWind's web runtime throws in dev with the default "media" mode.
  // We never use `dark:` variants anyway: the theme switches through CSS variables (_layout).
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    colors: {
      transparent: "transparent",
      ...tokens.colors,
    },
    fontFamily: tokens.fontFamily,
    fontSize: tokens.fontSize,
    borderRadius: tokens.borderRadius,
    extend: {},
  },
  plugins: [],
};
