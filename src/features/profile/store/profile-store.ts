
import { create } from "zustand";

import { profileApi } from "../services/profile-api";

import type {
  CompleteOnboardingRequest,
  RiderProfile,
  UpdateProfileRequest,
} from "../types/profile.types";

interface ProfileState {
  profile: RiderProfile | null;
  isLoading: boolean;
  isLoaded: boolean;
  isSubmitting: boolean;
  error: string | null;

  fetchProfile: () => Promise<RiderProfile>;
  completeOnboarding: (
    data: CompleteOnboardingRequest
  ) => Promise<RiderProfile>;
  updateProfile: (data: UpdateProfileRequest) => Promise<RiderProfile>;
  clearProfile: () => void;
}

export const useProfileStore = create<ProfileState>((set) => ({
  profile: null,
  isLoading: false,
  isLoaded: false,
  isSubmitting: false,
  error: null,

  fetchProfile: async () => {
    set({ isLoading: true, error: null });

    try {
      const profile = await profileApi.getMyProfile();

      set({
        profile,
        isLoaded: true,
        error: null,
      });

      return profile;
    } catch (error) {
      set({
        error: "Unable to load your rider profile.",
      });

      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  completeOnboarding: async (data) => {
    set({ isSubmitting: true, error: null });

    try {
      const profile = await profileApi.completeOnboarding(data);

      set({
        profile,
        isLoaded: true,
        error: null,
      });

      return profile;
    } catch (error) {
      set({
        error: "Unable to complete onboarding. Please try again.",
      });

      throw error;
    } finally {
      set({ isSubmitting: false });
    }
  },

  updateProfile: async (data) => {
    set({ isSubmitting: true, error: null });

    try {
      const profile = await profileApi.updateProfile(data);

      set({
        profile,
        isLoaded: true,
        error: null,
      });

      return profile;
    } catch (error) {
      set({
        error: "Unable to update your profile. Please try again.",
      });

      throw error;
    } finally {
      set({ isSubmitting: false });
    }
  },

  clearProfile: () => {
    set({
      profile: null,
      isLoading: false,
      isLoaded: false,
      isSubmitting: false,
      error: null,
    });
  },
}));
