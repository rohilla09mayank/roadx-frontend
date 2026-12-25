export const BrandColors = {
  primary: "#8B5CF6",
  primaryDark: "#7042D2",
  primaryLight: "#A78BFA",
};

export const Colors = {
  light: {
    background: "#FFFFFF",
    surface: "#F7F7FA",
    surfaceElevated: "#FFFFFF",
    text: "#171719",
    textSecondary: "#71717A",
    border: "#E4E4E7",
    primary: BrandColors.primary,
    onPrimary: "#FFFFFF",
    success: "#16A34A",
    warning: "#D97706",
    danger: "#DC2626",
    overlay: "rgba(0, 0, 0, 0.45)",
  },
  dark: {
    background: "#171719",
    surface: "#242428",
    surfaceElevated: "#2D2D33",
    text: "#FFFFFF",
    textSecondary: "#A1A1AA",
    border: "#3A3A40",
    primary: BrandColors.primary,
    onPrimary: "#FFFFFF",
    success: "#22C55E",
    warning: "#F59E0B",
    danger: "#EF4444",
    overlay: "rgba(0, 0, 0, 0.65)",
  },
} as const;

export type ThemeMode = keyof typeof Colors;

export type ThemeColors = {
  [Key in keyof typeof Colors.light]: string;
};

export type ThemeColorKey = keyof ThemeColors;
