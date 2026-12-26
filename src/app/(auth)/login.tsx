import { router } from "expo-router";
import { useState } from "react";
import axios from "axios";

import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "@/theme";
import { useAuthStore } from "@/features/auth/store/auth-store";

import type { ApiErrorResponse } from "@/features/auth/types/auth.types";

export default function LoginScreen() {
  const { colors } = useTheme();

  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.isLoading);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async () => {
    setErrorMessage("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      setErrorMessage("Please enter your email and password.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(normalizedEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    try {
      await login({
        email: normalizedEmail,
        password,
      });

      router.replace("/(tabs)");
    } catch (error) {
      if (axios.isAxiosError<ApiErrorResponse>(error)) {
        setErrorMessage(
          error.response?.data?.error?.message ??
            "Unable to sign in. Please try again."
        );
      } else {
        setErrorMessage("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={[styles.backText, { color: colors.text }]}>
            ← Back
          </Text>
        </Pressable>

        <View style={styles.headingContainer}>
          <Text style={[styles.brand, { color: colors.primary }]}>ROADX</Text>

          <Text style={[styles.heading, { color: colors.text }]}>
            Welcome back.
          </Text>

          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Sign in and get back to your adventures.
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={[styles.label, { color: colors.text }]}>
            Email address
          </Text>

          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            placeholderTextColor={colors.textSecondary}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            editable={!isLoading}
            style={[
              styles.input,
              {
                backgroundColor: colors.surface,
                color: colors.text,
                borderColor: colors.border,
              },
            ]}
          />

          <Text style={[styles.label, { color: colors.text }]}>
            Password
          </Text>

          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            placeholderTextColor={colors.textSecondary}
            secureTextEntry
            autoCapitalize="none"
            editable={!isLoading}
            style={[
              styles.input,
              {
                backgroundColor: colors.surface,
                color: colors.text,
                borderColor: colors.border,
              },
            ]}
          />

          {errorMessage ? (
            <Text style={[styles.errorText, { color: colors.danger }]}>
              {errorMessage}
            </Text>
          ) : null}

          <Pressable style={styles.forgotButton}>
            <Text style={[styles.forgotText, { color: colors.primary }]}>
              Forgot password?
            </Text>
          </Pressable>

          <Pressable
            onPress={handleLogin}
            disabled={isLoading}
            style={[
              styles.primaryButton,
              {
                backgroundColor: colors.primary,
                opacity: isLoading ? 0.7 : 1,
              },
            ]}
          >
            <Text style={styles.primaryButtonText}>
              {isLoading ? "Signing In..." : "Sign In"}
            </Text>
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Text style={{ color: colors.textSecondary }}>
            New to ROADX?{" "}
          </Text>

          <Pressable
            disabled={isLoading}
            onPress={() => router.push("/register")}
          >
            <Text style={{ color: colors.primary, fontWeight: "700" }}>
              Create account
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 26 },
  backButton: { paddingVertical: 16, alignSelf: "flex-start" },
  backText: { fontSize: 15, fontWeight: "600" },
  headingContainer: { marginTop: 48, marginBottom: 38 },
  brand: { fontSize: 14, fontWeight: "800", letterSpacing: 3, marginBottom: 18 },
  heading: { fontSize: 34, fontWeight: "800", letterSpacing: -1 },
  subtitle: { fontSize: 15, marginTop: 10, lineHeight: 22 },
  form: { gap: 12 },
  label: { fontSize: 14, fontWeight: "600", marginTop: 8 },
  input: {
    height: 54,
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 16,
    fontSize: 15,
  },
  errorText: {
    fontSize: 13,
    marginTop: 4,
  },
  forgotButton: { alignSelf: "flex-end", paddingVertical: 8 },
  forgotText: { fontSize: 13, fontWeight: "600" },
  primaryButton: {
    height: 56,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 14,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "auto",
    paddingVertical: 24,
  },
});


