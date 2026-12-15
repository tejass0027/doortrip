import { modeColors, themeColors, type ThemeName } from "@doortrip/tokens";
import { modeColorKey, type Mode } from "@doortrip/types";
import { useColorScheme } from "react-native";

/**
 * Hex colours for the places className cannot reach (react-native-svg, hard-edged shadows).
 * Everywhere else, use the token classes (bg-paper, text-ink, ...), which switch with the theme.
 */
export function useTheme() {
  const name: ThemeName = useColorScheme() === "dark" ? "dark" : "light";
  return {
    name,
    colors: themeColors[name],
    mode: (mode: Mode) => modeColors[name][modeColorKey(mode)],
  };
}
