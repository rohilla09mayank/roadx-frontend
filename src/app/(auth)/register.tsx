import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "@/theme";

export default function RegisterScreen() {
  const { colors } = useTheme();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const fields = [
    {
      label: "Full name",
      value: name,
      setter: setName,
      placeholder: "Enter your name",
      secure: false,
    },
    {
      label: "Email address",
      value: email,
      setter: setEmail,
      placeholder: "you@example.com",
      secure: false,
    },
    {
      label: "Password",
      value: password,
      setter: setPassword,
      placeholder: "Create a password",
      secure: true,
    },
    {
      label: "Confirm password",
      value: confirmPassword,
      setter: setConfirmPassword,
      placeholder: "Enter password again",
      secure: true,
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Text style={[styles.backText, { color: colors.text }]}>← Back</Text>
          </Pressable>

          <View style={styles.headingContainer}>
            <Text style={[styles.brand, { color: colors.primary }]}>ROADX</Text>
            <Text style={[styles.heading, { color: colors.text }]}>
              Join the ride.
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Create your account and start exploring.
            </Text>
          </View>

          <View style={styles.form}>
            {fields.map((field) => (
              <View key={field.label} style={styles.field}>
                <Text style={[styles.label, { color: colors.text }]}>
                  {field.label}
                </Text>
                <TextInput
                  value={field.value}
                  onChangeText={field.setter}
                  placeholder={field.placeholder}
                  placeholderTextColor={colors.textSecondary}
                  secureTextEntry={field.secure}
                  autoCapitalize={field.label === "Email address" ? "none" : "words"}
                  keyboardType={
                    field.label === "Email address" ? "email-address" : "default"
                  }
                  autoCorrect={false}
                  style={[
                    styles.input,
                    {
                      backgroundColor: colors.surface,
                      color: colors.text,
                      borderColor: colors.border,
                    },
                  ]}
                />
              </View>
            ))}

            <Pressable
              onPress={() => {}}
              style={[styles.primaryButton, { backgroundColor: colors.primary }]}
            >
              <Text style={styles.primaryButtonText}>Create Account</Text>
            </Pressable>
          </View>

          <View style={styles.footer}>
            <Text style={{ color: colors.textSecondary }}>
              Already have an account?{" "}
            </Text>
            <Pressable onPress={() => router.push("/login")}>
              <Text style={{ color: colors.primary, fontWeight: "700" }}>
                Sign in
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: 26 },
  backButton: { paddingVertical: 16, alignSelf: "flex-start" },
  backText: { fontSize: 15, fontWeight: "600" },
  headingContainer: { marginTop: 30, marginBottom: 28 },
  brand: { fontSize: 14, fontWeight: "800", letterSpacing: 3, marginBottom: 16 },
  heading: { fontSize: 34, fontWeight: "800", letterSpacing: -1 },
  subtitle: { fontSize: 15, marginTop: 10, lineHeight: 22 },
  form: { gap: 16 },
  field: { gap: 8 },
  label: { fontSize: 14, fontWeight: "600" },
  input: {
    height: 54,
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 16,
    fontSize: 15,
  },
  primaryButton: {
    height: 56,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  primaryButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 26,
    marginTop: "auto",
  },
});

