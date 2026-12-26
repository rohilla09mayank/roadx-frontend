import { useAuthStore } from "@/features/auth/store/auth-store";
import { router } from "expo-router";
import { useEffect } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "@/theme";

export default function WelcomeScreen() {
  const { colors } = useTheme();

  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  const isInitialized = useAuthStore(
    (state) => state.isInitialized
  );

  useEffect(() => {
    if (isInitialized && isAuthenticated) {
      router.replace("/(tabs)");
    }
  }, [isInitialized, isAuthenticated]);

  if (!isInitialized || isAuthenticated) {
    return null;
  }
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.content}>
        <View style={styles.brand}>
          <View style={styles.logoMark}>
            <Text style={styles.logoText}>R</Text>
          </View>
          <Text style={[styles.brandName, { color: colors.text }]}>
            ROAD<Text style={{ color: colors.primary }}>X</Text>
          </Text>
        </View>

        <View style={styles.hero}>
          <View style={styles.visual}>
            <View style={styles.outerRing} />
            <View style={styles.innerRing} />
            <View style={styles.centerCircle}>
              <Text style={styles.motorcycle}>🏍️</Text>
            </View>
            <View style={styles.purpleDot} />
            <View style={styles.smallDot} />
          </View>

          <Text style={[styles.eyebrow, { color: colors.primary }]}>
            YOUR NEXT ADVENTURE STARTS HERE
          </Text>

          <Text style={[styles.heading, { color: colors.text }]}>
            Ride Beyond{"\n"}
            <Text style={{ color: colors.primary }}>Roads.</Text>
          </Text>

          <Text style={[styles.description, { color: colors.textSecondary }]}>
            Discover new routes, find your riding crew and make every journey
            unforgettable.
          </Text>
        </View>

        <View style={styles.actions}>
          <Pressable
            onPress={() => router.push("/register")}
            style={({ pressed }) => [
              styles.primaryButton,
              { backgroundColor: colors.primary, opacity: pressed ? 0.8 : 1 },
            ]}
          >
            <Text style={styles.primaryButtonText}>Get Started</Text>
            <Text style={styles.arrow}>→</Text>
          </Pressable>

          <Pressable
            onPress={() => router.push("/login")}
            style={[
              styles.secondaryButton,
              { borderColor: colors.border },
            ]}
          >
            <Text style={[styles.secondaryButtonText, { color: colors.text }]}>
              I already have an account
            </Text>
          </Pressable>

          <Text style={[styles.footer, { color: colors.textSecondary }]}>
            BUILT FOR THE LOVE OF RIDING
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 28,
    justifyContent: "space-between",
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingTop: 12,
  },
  logoMark: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#8B5CF6",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "800",
  },
  brandName: {
    fontSize: 21,
    fontWeight: "800",
    letterSpacing: 2,
  },
  hero: {
    alignItems: "center",
    paddingBottom: 12,
  },
  visual: {
    width: 260,
    height: 260,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
  },
  outerRing: {
    position: "absolute",
    width: 250,
    height: 250,
    borderRadius: 125,
    borderWidth: 1,
    borderColor: "rgba(139, 92, 246, 0.18)",
  },
  innerRing: {
    position: "absolute",
    width: 195,
    height: 195,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "rgba(139, 92, 246, 0.35)",
  },
  centerCircle: {
    width: 142,
    height: 142,
    borderRadius: 71,
    backgroundColor: "rgba(139, 92, 246, 0.13)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(139, 92, 246, 0.5)",
  },
  motorcycle: {
    fontSize: 68,
  },
  purpleDot: {
    position: "absolute",
    top: 42,
    right: 42,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#8B5CF6",
  },
  smallDot: {
    position: "absolute",
    bottom: 45,
    left: 35,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#A78BFA",
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 16,
    textAlign: "center",
  },
  heading: {
    fontSize: 43,
    fontWeight: "800",
    textAlign: "center",
    lineHeight: 50,
    letterSpacing: -1.5,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    textAlign: "center",
    marginTop: 16,
    maxWidth: 310,
  },
  actions: {
    gap: 14,
    paddingBottom: 18,
  },
  primaryButton: {
    minHeight: 56,
    borderRadius: 16,
    paddingHorizontal: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  arrow: {
    color: "#FFFFFF",
    fontSize: 22,
    position: "absolute",
    right: 22,
  },
  secondaryButton: {
    minHeight: 54,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: "600",
  },
  footer: {
    textAlign: "center",
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 2,
    marginTop: 8,
  },
});


