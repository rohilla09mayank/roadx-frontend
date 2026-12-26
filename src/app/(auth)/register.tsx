import { router } from "expo-router";
import { useState } from "react";
import axios from "axios";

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
import { useAuthStore } from "@/features/auth/store/auth-store";

import type { ApiErrorResponse } from "@/features/auth/types/auth.types";

export default function RegisterScreen() {
const { colors } = useTheme();

const register = useAuthStore((state) => state.register);
const isLoading = useAuthStore((state) => state.isLoading);

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");
const [errorMessage, setErrorMessage] = useState("");
const [successMessage, setSuccessMessage] = useState("");

const handleRegister = async () => {
setErrorMessage("");
setSuccessMessage("");

const normalizedName = name.trim();
const normalizedEmail = email.trim().toLowerCase();

if (!normalizedName || !normalizedEmail || !password || !confirmPassword) {
setErrorMessage("Please complete all fields.");
return;
}

const emailPattern = /^[^\s@]+@[^\s@]+.[^\s@]+$/;

if (!emailPattern.test(normalizedEmail)) {
setErrorMessage("Please enter a valid email address.");
return;
}

if (password.length < 10) {
setErrorMessage("Password must contain at least 10 characters.");
return;
}

if (password !== confirmPassword) {
setErrorMessage("Passwords do not match.");
return;
}

try {
const response = await register({
displayName: normalizedName,
email: normalizedEmail,
password,
});

setSuccessMessage(
response.verification.required
? "Account created successfully. Email verification is not configured yet. Please sign in."
: "Account created successfully. Please sign in."
);

setTimeout(() => {
router.replace("/login");
}, 1800);
} catch (error) {
if (axios.isAxiosError<ApiErrorResponse>(error)) {
setErrorMessage(
error.response?.data?.error?.message ??
"Unable to create your account. Please try again."
);
} else {
setErrorMessage("Something went wrong. Please try again.");
}
}
};

const fields = [
{
label: "Full name",
value: name,
setter: setName,
placeholder: "Enter your name",
secure: false,
keyboardType: "default" as const,
autoCapitalize: "words" as const,
},
{
label: "Email address",
value: email,
setter: setEmail,
placeholder: "you@example.com",
secure: false,
keyboardType: "email-address" as const,
autoCapitalize: "none" as const,
},
{
label: "Password",
value: password,
setter: setPassword,
placeholder: "Create a password",
secure: true,
keyboardType: "default" as const,
autoCapitalize: "none" as const,
},
{
label: "Confirm password",
value: confirmPassword,
setter: setConfirmPassword,
placeholder: "Enter password again",
secure: true,
keyboardType: "default" as const,
autoCapitalize: "none" as const,
},
];

return (
<SafeAreaView
style={[styles.container, { backgroundColor: colors.background }]}
>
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
<Text style={[styles.backText, { color: colors.text }]}>
← Back
</Text>
</Pressable>

<View style={styles.headingContainer}>
<Text style={[styles.brand, { color: colors.primary }]}>
ROADX
</Text>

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
keyboardType={field.keyboardType}
autoCapitalize={field.autoCapitalize}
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
</View>
))}

{errorMessage ? (
<Text style={[styles.message, { color: colors.danger }]}>
{errorMessage}
</Text>
) : null}

{successMessage ? (
<Text style={[styles.message, { color: colors.success }]}>
{successMessage}
</Text>
) : null}

<Pressable
onPress={handleRegister}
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
{isLoading ? "Creating Account..." : "Create Account"}
</Text>
</Pressable>
</View>

<View style={styles.footer}>
<Text style={{ color: colors.textSecondary }}>
Already have an account?{" "}
</Text>

<Pressable
disabled={isLoading}
onPress={() => router.push("/login")}
>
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
brand: {
fontSize: 14,
fontWeight: "800",
letterSpacing: 3,
marginBottom: 16,
},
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
message: {
fontSize: 13,
lineHeight: 19,
},
primaryButton: {
height: 56,
borderRadius: 15,
alignItems: "center",
justifyContent: "center",
marginTop: 10,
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
paddingVertical: 26,
marginTop: "auto",
},
});
