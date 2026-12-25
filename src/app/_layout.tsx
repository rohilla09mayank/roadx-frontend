import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { RoadxThemeProvider, useTheme } from "@/theme";

function AppNavigator() {
  const { isDark, colors } = useTheme();

  return (
    <>
      <StatusBar style={isDark ? "light" : "dark"} />

      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: colors.background,
          },
          animation: "slide_from_right",
        }}
      />
    </>
  );
}

export default function RootLayout() {
  return (
    <RoadxThemeProvider>
      <AppNavigator />
    </RoadxThemeProvider>
  );
}
