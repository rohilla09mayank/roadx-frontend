
export type RidingExperience =
  | "beginner"
  | "intermediate"
  | "experienced"
  | "expert";

export type RidingStyle =
  | "solo"
  | "group"
  | "touring"
  | "weekend"
  | "adventure"
  | "off_road"
  | "city";

export interface RiderProfile {
  id: string;
  email: string;
  displayName: string;
  avatarUrl: string | null;
  bio: string | null;
  homeCity: string | null;
  ridingExperience: RidingExperience | null;
  ridingStyle: RidingStyle[] | null;
  preferences: Record<string, unknown> | null;
  onboardingCompleted: boolean;
  onboardingCompletedAt: string | null;
}

export interface CompleteOnboardingRequest {
  displayName: string;
  homeCity: string;
  ridingExperience: RidingExperience;
  ridingStyle: RidingStyle[];
  bio?: string | null;
}

export interface UpdateProfileRequest {
  displayName?: string;
  avatarUrl?: string | null;
  bio?: string | null;
  homeCity?: string | null;
  ridingExperience?: RidingExperience | null;
  ridingStyle?: RidingStyle[];
  preferences?: Record<string, unknown>;
}
