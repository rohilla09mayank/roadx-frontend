import { useEffect } from "react";
import { router, Stack } from "expo-router";

import { useTheme } from "@/theme";
import { useAuthStore } from "@/features/auth/store/auth-store";

export default function TabsLayout() {
  const { colors } = useTheme();

  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  const isInitialized = useAuthStore(
    (state) => state.isInitialized
  );

  useEffect(() => {
    if (isInitialized && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isInitialized, isAuthenticated]);

  if (!isInitialized || !isAuthenticated) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: colors.background,
        },
        animation: "fade",
      }}
    />
  );
}
