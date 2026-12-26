
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useTheme } from "@/theme";
import { useAuthStore } from "@/features/auth/store/auth-store";
import { useProfileStore } from "@/features/profile/store/profile-store";

import type {
  RidingExperience,
  RidingStyle,
} from "@/features/profile/types/profile.types";

const EXPERIENCE_OPTIONS: {
  value: RidingExperience;
  title: string;
  description: string;
}[] = [
  {
    value: "beginner",
    title: "Beginner",
    description: "I'm relatively new to motorcycle riding.",
  },
  {
    value: "intermediate",
    title: "Intermediate",
    description: "I ride regularly and know my way around.",
  },
  {
    value: "experienced",
    title: "Experienced",
    description: "I'm confident on different roads and terrains.",
  },
  {
    value: "expert",
    title: "Expert",
    description: "I've spent years exploring challenging routes.",
  },
];

const STYLE_OPTIONS: {
  value: RidingStyle;
  title: string;
  description: string;
}[] = [
  {
    value: "solo",
    title: "Solo Rides",
    description: "Exploring independently",
  },
  {
    value: "group",
    title: "Group Rides",
    description: "Riding with a crew",
  },
  {
    value: "touring",
    title: "Touring",
    description: "Long-distance journeys",
  },
  {
    value: "weekend",
    title: "Weekend Rides",
    description: "Short escapes and getaways",
  },
  {
    value: "adventure",
    title: "Adventure",
    description: "Exploration and road trips",
  },
  {
    value: "off_road",
    title: "Off-road",
    description: "Trails and rough terrain",
  },
  {
    value: "city",
    title: "City Riding",
    description: "Everyday urban riding",
  },
];

const TOTAL_STEPS = 3;

export default function OnboardingScreen() {
  const { colors } = useTheme();

  const user = useAuthStore((state) => state.user);

  const completeOnboarding = useProfileStore(
    (state) => state.completeOnboarding
  );

  const isSubmitting = useProfileStore(
    (state) => state.isSubmitting
  );

  const [step, setStep] = useState(1);

  const [displayName, setDisplayName] = useState(
    user?.displayName ?? ""
  );

  const [homeCity, setHomeCity] = useState("");
  const [bio, setBio] = useState("");
  const [ridingExperience, setRidingExperience] =
    useState<RidingExperience | null>(null);

  const [ridingStyles, setRidingStyles] = useState<RidingStyle[]>([]);
  const [errorMessage, setErrorMessage] = useState("");

  const toggleStyle = (style: RidingStyle) => {
    setRidingStyles((current) =>
      current.includes(style)
        ? current.filter((item) => item !== style)
        : [...current, style]
    );
  };

  const handleContinue = () => {
    setErrorMessage("");

    if (step === 1) {
      if (!displayName.trim()) {
        setErrorMessage("Please enter your display name.");
        return;
      }

      if (displayName.trim().length > 80) {
        setErrorMessage("Display name must be 80 characters or fewer.");
        return;
      }

      if (!homeCity.trim()) {
        setErrorMessage("Please enter your home city.");
        return;
      }

      if (homeCity.trim().length > 100) {
        setErrorMessage("City name must be 100 characters or fewer.");
        return;
      }
    }

    if (step === 2 && !ridingExperience) {
      setErrorMessage("Please select your riding experience.");
      return;
    }

    if (step < TOTAL_STEPS) {
      setStep((current) => current + 1);
    }
  };

  const handleBack = () => {
    setErrorMessage("");
    setStep((current) => Math.max(1, current - 1));
  };

  const handleSubmit = async () => {
    setErrorMessage("");

    if (ridingStyles.length === 0) {
      setErrorMessage("Select at least one riding style.");
      return;
    }

    if (!ridingExperience) {
      setErrorMessage("Please select your riding experience.");
      setStep(2);
      return;
    }

    try {
      await completeOnboarding({
        displayName: displayName.trim(),
        homeCity: homeCity.trim(),
        ridingExperience,
        ridingStyle: ridingStyles,
        bio: bio.trim() || null,
      });

      // Root navigation observes the updated profile store
      // and redirects completed riders to the main app.
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.error?.message ??
          "Unable to save your profile. Please try again."
      );
    }
  };

  const progressWidth = `${(step / TOTAL_STEPS) * 100}%` as const;

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.header}>
        <Text style={[styles.brand, { color: colors.text }]}>
          ROAD<Text style={{ color: colors.primary }}>X</Text>
        </Text>

        <Text style={[styles.stepLabel, { color: colors.textSecondary }]}>
          STEP {step} OF {TOTAL_STEPS}
        </Text>
      </View>

      <View style={[styles.progressTrack, { backgroundColor: colors.surface }]}>
        <View
          style={[
            styles.progressFill,
            {
              backgroundColor: colors.primary,
              width: progressWidth,
            },
          ]}
        />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {step === 1 && (
          <>
            <Text style={[styles.eyebrow, { color: colors.primary }]}>
              LET'S GET TO KNOW YOU
            </Text>

            <Text style={[styles.heading, { color: colors.text }]}>
              First, tell us{"\n"}about yourself.
            </Text>

            <Text style={[styles.description, { color: colors.textSecondary }]}>
              Help us make your ROADX experience feel more personal.
            </Text>

            <View style={styles.form}>
              <Text style={[styles.label, { color: colors.text }]}>
                Display name *
              </Text>

              <TextInput
                value={displayName}
                onChangeText={setDisplayName}
                placeholder="What should we call you?"
                placeholderTextColor={colors.textSecondary}
                maxLength={80}
                editable={!isSubmitting}
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    color: colors.text,
                  },
                ]}
              />

              <Text style={[styles.label, { color: colors.text }]}>
                Home city *
              </Text>

              <TextInput
                value={homeCity}
                onChangeText={setHomeCity}
                placeholder="e.g. Bengaluru"
                placeholderTextColor={colors.textSecondary}
                maxLength={100}
                editable={!isSubmitting}
                autoCapitalize="words"
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    color: colors.text,
                  },
                ]}
              />

              <Text style={[styles.label, { color: colors.text }]}>
                About you{" "}
                <Text style={{ color: colors.textSecondary }}>
                  (Optional)
                </Text>
              </Text>

              <TextInput
                value={bio}
                onChangeText={setBio}
                placeholder="Tell other riders a little about yourself..."
                placeholderTextColor={colors.textSecondary}
                multiline
                maxLength={250}
                editable={!isSubmitting}
                textAlignVertical="top"
                style={[
                  styles.input,
                  styles.bioInput,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    color: colors.text,
                  },
                ]}
              />

              <Text style={[styles.helper, { color: colors.textSecondary }]}>
                {bio.length}/250 characters
              </Text>
            </View>
          </>
        )}

        {step === 2 && (
          <>
            <Text style={[styles.eyebrow, { color: colors.primary }]}>
              KNOW YOUR RIDING LEVEL
            </Text>

            <Text style={[styles.heading, { color: colors.text }]}>
              How experienced{"\n"}are you?
            </Text>

            <Text style={[styles.description, { color: colors.textSecondary }]}>
              There's no right or wrong answer. This helps us understand your
              riding background.
            </Text>

            <View style={styles.options}>
              {EXPERIENCE_OPTIONS.map((option) => {
                const selected = ridingExperience === option.value;

                return (
                  <Pressable
                    key={option.value}
                    onPress={() => {
                      setRidingExperience(option.value);
                      setErrorMessage("");
                    }}
                    style={[
                      styles.optionCard,
                      {
                        backgroundColor: selected
                          ? colors.primary + "18"
                          : colors.surface,
                        borderColor: selected
                          ? colors.primary
                          : colors.border,
                      },
                    ]}
                  >
                    <View style={styles.optionContent}>
                      <Text
                        style={[
                          styles.optionTitle,
                          { color: colors.text },
                        ]}
                      >
                        {option.title}
                      </Text>

                      <Text
                        style={[
                          styles.optionDescription,
                          { color: colors.textSecondary },
                        ]}
                      >
                        {option.description}
                      </Text>
                    </View>

                    <View
                      style={[
                        styles.radioOuter,
                        {
                          borderColor: selected
                            ? colors.primary
                            : colors.textSecondary,
                        },
                      ]}
                    >
                      {selected && (
                        <View
                          style={[
                            styles.radioInner,
                            { backgroundColor: colors.primary },
                          ]}
                        />
                      )}
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </>
        )}

        {step === 3 && (
          <>
            <Text style={[styles.eyebrow, { color: colors.primary }]}>
              FIND YOUR RIDING VIBE
            </Text>

            <Text style={[styles.heading, { color: colors.text }]}>
              What kind of{"\n"}rider are you?
            </Text>

            <Text style={[styles.description, { color: colors.textSecondary }]}>
              Choose all the riding styles you enjoy. You can always change
              these later.
            </Text>

            <View style={styles.options}>
              {STYLE_OPTIONS.map((option) => {
                const selected = ridingStyles.includes(option.value);

                return (
                  <Pressable
                    key={option.value}
                    onPress={() => {
                      toggleStyle(option.value);
                      setErrorMessage("");
                    }}
                    style={[
                      styles.optionCard,
                      {
                        backgroundColor: selected
                          ? colors.primary + "18"
                          : colors.surface,
                        borderColor: selected
                          ? colors.primary
                          : colors.border,
                      },
                    ]}
                  >
                    <View style={styles.optionContent}>
                      <Text
                        style={[
                          styles.optionTitle,
                          { color: colors.text },
                        ]}
                      >
                        {option.title}
                      </Text>

                      <Text
                        style={[
                          styles.optionDescription,
                          { color: colors.textSecondary },
                        ]}
                      >
                        {option.description}
                      </Text>
                    </View>

                    <View
                      style={[
                        styles.checkbox,
                        {
                          borderColor: selected
                            ? colors.primary
                            : colors.textSecondary,
                          backgroundColor: selected
                            ? colors.primary
                            : "transparent",
                        },
                      ]}
                    >
                      {selected && (
                        <Text style={styles.checkmark}>✓</Text>
                      )}
                    </View>
                  </Pressable>
                );
              })}
            </View>

            <Text style={[styles.selectionCount, { color: colors.textSecondary }]}>
              {ridingStyles.length} riding style(s) selected
            </Text>
          </>
        )}

        {errorMessage ? (
          <Text style={[styles.errorText, { color: colors.danger }]}>
            {errorMessage}
          </Text>
        ) : null}
      </ScrollView>

      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        {step > 1 && (
          <Pressable
            onPress={handleBack}
            disabled={isSubmitting}
            style={[styles.backButton, { borderColor: colors.border }]}
          >
            <Text style={[styles.backButtonText, { color: colors.text }]}>
              Back
            </Text>
          </Pressable>
        )}

        <Pressable
          onPress={step === TOTAL_STEPS ? handleSubmit : handleContinue}
          disabled={isSubmitting}
          style={[
            styles.primaryButton,
            {
              backgroundColor: colors.primary,
              flex: 1,
              opacity: isSubmitting ? 0.7 : 1,
            },
          ]}
        >
          {isSubmitting ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.primaryButtonText}>
              {step === TOTAL_STEPS ? "Complete Profile" : "Continue"}
            </Text>
          )}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 26,
    paddingTop: 18,
    paddingBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brand: {
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: 2,
  },
  stepLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
  },
  progressTrack: {
    height: 4,
    marginHorizontal: 26,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 26,
    paddingTop: 32,
    paddingBottom: 30,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.8,
    marginBottom: 15,
  },
  heading: {
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -1,
    lineHeight: 41,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 28,
  },
  form: {
    gap: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 8,
  },
  input: {
    height: 54,
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 15,
    fontSize: 15,
  },
  bioInput: {
    height: 105,
    paddingTop: 14,
  },
  helper: {
    textAlign: "right",
    fontSize: 11,
  },
  options: {
    gap: 12,
  },
  optionCard: {
    minHeight: 76,
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  optionContent: {
    flex: 1,
    gap: 5,
  },
  optionTitle: {
    fontSize: 15,
    fontWeight: "700",
  },
  optionDescription: {
    fontSize: 12,
    lineHeight: 18,
  },
  radioOuter: {
    width: 21,
    height: 21,
    borderWidth: 1.5,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  radioInner: {
    width: 11,
    height: 11,
    borderRadius: 6,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 1.5,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  checkmark: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
  selectionCount: {
    fontSize: 12,
    marginTop: 16,
  },
  errorText: {
    fontSize: 13,
    fontWeight: "500",
    marginTop: 18,
    lineHeight: 19,
  },
  footer: {
    paddingHorizontal: 26,
    paddingTop: 15,
    paddingBottom: 20,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    gap: 12,
  },
  backButton: {
    minWidth: 90,
    height: 54,
    borderWidth: 1,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  backButtonText: {
    fontSize: 14,
    fontWeight: "700",
  },
  primaryButton: {
    height: 54,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});
