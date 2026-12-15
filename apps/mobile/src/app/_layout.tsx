import "../../global.css";

import theme from "@doortrip/tokens/theme.json";
import { Fraunces_600SemiBold, Fraunces_700Bold } from "@expo-google-fonts/fraunces";
import { IBMPlexMono_400Regular, IBMPlexMono_500Medium } from "@expo-google-fonts/ibm-plex-mono";
import {
  IBMPlexSans_400Regular,
  IBMPlexSans_500Medium,
  IBMPlexSans_600SemiBold,
} from "@expo-google-fonts/ibm-plex-sans";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { vars } from "nativewind";
import { useEffect } from "react";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useTheme } from "@/theme";

void SplashScreen.preventAutoHideAsync();

// The token colours are CSS variables (see packages/tokens). Setting them on the root view
// switches every `bg-paper` / `text-ink` below it between light and dark.
const themeVars = {
  light: vars(theme.vars.light),
  dark: vars(theme.vars.dark),
};

export default function RootLayout() {
  const { name } = useTheme();
  const [loaded, error] = useFonts({
    Fraunces_600SemiBold,
    Fraunces_700Bold,
    IBMPlexSans_400Regular,
    IBMPlexSans_500Medium,
    IBMPlexSans_600SemiBold,
    IBMPlexMono_400Regular,
    IBMPlexMono_500Medium,
  });
  const ready = loaded || error !== null;

  useEffect(() => {
    if (ready) void SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;

  return (
    <SafeAreaProvider>
      <View style={themeVars[name]} className="flex-1 bg-paper">
        <StatusBar style={name === "dark" ? "light" : "dark"} />
        <Stack
          screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "transparent" } }}
        />
      </View>
    </SafeAreaProvider>
  );
}
