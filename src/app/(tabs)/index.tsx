
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useProfileStore } from "@/features/profile/store/profile-store";

import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useTheme } from "@/theme";
import { useAuthStore } from "@/features/auth/store/auth-store";

export default function HomeScreen() {
  const { colors } = useTheme();

  const clearProfile = useProfileStore((state) => state.clearProfile);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const isLoading = useAuthStore((state) => state.isLoading);

  const handleLogout = async () => {
    await logout();
    clearProfile();
    router.replace("/");
  };

  return (
    <SafeAreaView
      edges={["top", "bottom"]}
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <View style={styles.header}>
        <Text style={[styles.brand, { color: colors.text }]}>
          ROAD<Text style={{ color: colors.primary }}>X</Text>
        </Text>

        <Pressable
          onPress={handleLogout}
          disabled={isLoading}
          style={[
            styles.logoutButton,
            { borderColor: colors.border },
          ]}
        >
          <Text style={[styles.logoutText, { color: colors.text }]}>
            {isLoading ? "Logging out..." : "Logout"}
          </Text>
        </Pressable>
      </View>

      <View style={styles.content}>
        <Text style={[styles.eyebrow, { color: colors.primary }]}>
          YOUR RIDING JOURNEY STARTS HERE
        </Text>

        <Text style={[styles.heading, { color: colors.text }]}>
          Welcome{user?.displayName ? `, ${user.displayName}` : ""}.
        </Text>

        <Text
          style={[
            styles.description,
            { color: colors.textSecondary },
          ]}
        >
          Your next adventure is waiting. Get ready to explore new roads,
          discover riding communities and make every journey count.
        </Text>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <Text style={[styles.cardTitle, { color: colors.text }]}>
            Your ROADX dashboard
          </Text>

          <Text
            style={[
              styles.cardDescription,
              { color: colors.textSecondary },
            ]}
          >
            We're building your riding experience. Ride planning, live
            tracking and community features are coming next.
          </Text>
        </View>
      </View>

      <Text style={[styles.footer, { color: colors.textSecondary }]}>
        BUILT FOR THE LOVE OF RIDING
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 26,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 18,
  },
  brand: {
    fontSize: 23,
    fontWeight: "800",
    letterSpacing: 2,
  },
  logoutButton: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderWidth: 1,
    borderRadius: 10,
  },
  logoutText: {
    fontSize: 13,
    fontWeight: "600",
  },
  content: {
    flex: 1,
    justifyContent: "center",
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 16,
  },
  heading: {
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -1,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    marginTop: 14,
  },
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 20,
    marginTop: 32,
    gap: 10,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  cardDescription: {
    fontSize: 14,
    lineHeight: 22,
  },
  footer: {
    textAlign: "center",
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 1.5,
    paddingVertical: 20,
  },
});
