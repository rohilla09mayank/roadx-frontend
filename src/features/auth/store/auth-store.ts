import { create } from "zustand";

import { authApi } from "../services/auth-api";
import { tokenStorage } from "@/services/storage/token-storage";

import type {
  AuthUser,
  LoginRequest,
  RegisterRequest,
  RegisterResponse,
} from "../types/auth.types";

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitialized: boolean;

  initialize: () => Promise<void>;
  login: (data: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<RegisterResponse>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  isInitialized: false,

  initialize: async () => {
    set({ isLoading: true });

    try {
      const [accessToken, refreshToken, user] = await Promise.all([
        tokenStorage.getAccessToken(),
        tokenStorage.getRefreshToken(),
        tokenStorage.getUser(),
      ]);

      if (!refreshToken || !user) {
        await tokenStorage.clearTokens();

        set({
          user: null,
          isAuthenticated: false,
          isInitialized: true,
        });

        return;
      }

      // If the access token is missing, try restoring the session
      // using the saved refresh token.
      if (!accessToken) {
        const tokens = await authApi.refresh({ refreshToken });

        await tokenStorage.saveTokens(
          tokens.accessToken,
          tokens.refreshToken
        );
      }

      set({
        user,
        isAuthenticated: true,
        isInitialized: true,
      });
    } catch {
      await tokenStorage.clearTokens();

      set({
        user: null,
        isAuthenticated: false,
        isInitialized: true,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  login: async (data) => {
    set({ isLoading: true });

    try {
      const response = await authApi.login(data);

      await tokenStorage.saveTokens(
        response.accessToken,
        response.refreshToken
      );

      await tokenStorage.saveUser(response.user);

      set({
        user: response.user,
        isAuthenticated: true,
        isInitialized: true,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  register: async (data) => {
    set({ isLoading: true });

    try {
      return await authApi.register(data);
    } finally {
      set({ isLoading: false });
    }
  },

  logout: async () => {
    set({ isLoading: true });

    try {
      const refreshToken = await tokenStorage.getRefreshToken();

      if (refreshToken) {
        try {
          await authApi.logout({ refreshToken });
        } catch {
          // Local logout must still complete if the server is unavailable.
        }
      }
    } finally {
      await tokenStorage.clearTokens();

      set({
        user: null,
        isAuthenticated: false,
        isInitialized: true,
        isLoading: false,
      });
    }
  },
}));
