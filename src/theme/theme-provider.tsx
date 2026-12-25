import React, {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { useColorScheme } from "react-native";

import { Colors, type ThemeColors, type ThemeMode } from "./colors";

export type ThemePreference = "system" | ThemeMode;

interface ThemeContextValue {
  mode: ThemePreference;
  resolvedMode: ThemeMode;
  colors: ThemeColors;
  isDark: boolean;
  setMode: (mode: ThemePreference) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export function RoadxThemeProvider({ children }: ThemeProviderProps) {
  const systemColorScheme = useColorScheme();
  const [mode, setMode] = useState<ThemePreference>("system");

  const resolvedMode: ThemeMode =
    mode === "system"
      ? systemColorScheme === "dark"
        ? "dark"
        : "light"
      : mode;

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode,
      resolvedMode,
      colors: Colors[resolvedMode],
      isDark: resolvedMode === "dark",
      setMode,
    }),
    [mode, resolvedMode]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside RoadxThemeProvider");
  }

  return context;
}
