
import { useEffect } from "react";
import { router, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { RoadxThemeProvider, useTheme } from "@/theme";
import { useAuthStore } from "@/features/auth/store/auth-store";
import { useProfileStore } from "@/features/profile/store/profile-store";

function AppNavigator() {
  const { isDark, colors } = useTheme();
  const initialize = useAuthStore((state) => state.initialize);

  
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );
  const isInitialized = useAuthStore(
    (state) => state.isInitialized
  );
  
  useEffect(() => {
    initialize();
  }, [initialize]);

  const profile = useProfileStore((state) => state.profile);
  const isProfileLoaded = useProfileStore((state) => state.isLoaded);
  const isProfileLoading = useProfileStore((state) => state.isLoading);
  const profileError = useProfileStore((state) => state.error);
  const fetchProfile = useProfileStore((state) => state.fetchProfile);

  useEffect(() => {
    if (
      isInitialized &&
      isAuthenticated &&
      !isProfileLoaded &&
      !isProfileLoading &&
      !profileError
    ) {
      fetchProfile().catch(() => {
        // The retry UI below handles profile loading failures.
      });
    }
  }, [
    isInitialized,
    isAuthenticated,
    isProfileLoaded,
    isProfileLoading,
    profileError,
    fetchProfile,
  ]);

  useEffect(() => {
    if (!isInitialized || !isAuthenticated || !isProfileLoaded || !profile) {
      return;
    }

    if (!profile.onboardingCompleted) {
      router.replace("/onboarding");
    } else {
      router.replace("/(tabs)");
    }
  }, [
    isInitialized,
    isAuthenticated,
    isProfileLoaded,
    profile?.onboardingCompleted,
  ]);

  const retryProfile = () => {
    fetchProfile().catch(() => {
      // Keep the user on the retry screen if the request fails again.
    });
  };

  const showProfileGate =
    isInitialized && isAuthenticated && !isProfileLoaded;

  return (
    <>
      <StatusBar style={isDark ? "light" : "dark"} />

      {showProfileGate ? (
        <View
          style={[
            styles.gate,
            { backgroundColor: colors.background },
          ]}
        >
          {isProfileLoading ? (
            <>
              <ActivityIndicator size="large" color={colors.primary} />
              <Text style={[styles.gateText, { color: colors.textSecondary }]}>
                Loading your rider profile...
              </Text>
            </>
          ) : (
            <>
              <Text style={[styles.errorTitle, { color: colors.text }]}>
                Couldn't load your profile
              </Text>

              <Text
                style={[
                  styles.gateText,
                  { color: colors.textSecondary },
                ]}
              >
                Check your internet connection and try again.
              </Text>

              <Pressable
                onPress={retryProfile}
                style={[
                  styles.retryButton,
                  { backgroundColor: colors.primary },
                ]}
              >
                <Text style={styles.retryButtonText}>Try Again</Text>
              </Pressable>
            </>
          )}
        </View>
      ) : (
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: {
              backgroundColor: colors.background,
            },
            animation: "slide_from_right",
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="onboarding" />
        </Stack>
      )}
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

const styles = StyleSheet.create({
  gate: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 28,
    gap: 16,
  },
  gateText: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
  },
  errorTitle: {
    fontSize: 21,
    fontWeight: "700",
  },
  retryButton: {
    minWidth: 150,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  retryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});
