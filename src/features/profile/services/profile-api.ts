
import { apiClient } from "@/services/api/client";

import type {
    CompleteOnboardingRequest,
    RiderProfile,
    UpdateProfileRequest,
} from "../types/profile.types";

export const profileApi = {
  async getMyProfile(): Promise<RiderProfile> {
    const response = await apiClient.get<RiderProfile>("/profile/me");

    return response.data;
  },

  async completeOnboarding(
    data: CompleteOnboardingRequest
  ): Promise<RiderProfile> {
    const response = await apiClient.put<RiderProfile>(
      "/profile/me/onboarding",
      data
    );

    return response.data;
  },

  async updateProfile(
    data: UpdateProfileRequest
  ): Promise<RiderProfile> {
    const response = await apiClient.put<RiderProfile>(
      "/profile/me",
      data
    );

    return response.data;
  },
};
