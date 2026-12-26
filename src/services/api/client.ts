import axios, {
  type InternalAxiosRequestConfig,
} from "axios";

import { tokenStorage } from "@/services/storage/token-storage";
import type { RefreshResponse } from "@/features/auth/types/auth.types";

const baseURL = process.env.EXPO_PUBLIC_API_URL;

if (!baseURL) {
  throw new Error("EXPO_PUBLIC_API_URL is not configured.");
}

export const apiClient = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

interface RetryableRequest extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

let refreshPromise: Promise<RefreshResponse> | null = null;

// Attach the access token to outgoing requests.
apiClient.interceptors.request.use(async (config) => {
  const accessToken = await tokenStorage.getAccessToken();

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

// Refresh an expired access token and retry the original request.
apiClient.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config as RetryableRequest | undefined;

    if (!originalRequest || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    // Do not attempt refresh for authentication endpoints.
    if (originalRequest.url?.includes("/auth/")) {
      return Promise.reject(error);
    }

    // Prevent an infinite retry loop.
    if (originalRequest._retry) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    const refreshToken = await tokenStorage.getRefreshToken();

    if (!refreshToken) {
      await tokenStorage.clearTokens();
      return Promise.reject(error);
    }

    try {
      if (!refreshPromise) {
        // Use plain Axios so the refresh request does not trigger
        // this same response interceptor.
        refreshPromise = axios
          .post<RefreshResponse>(
            `${baseURL}/auth/refresh`,
            { refreshToken },
            {
              timeout: 15000,
              headers: {
                "Content-Type": "application/json",
              },
            }
          )
          .then((response) => response.data);
      }

      const tokens = await refreshPromise;

      await tokenStorage.saveTokens(
        tokens.accessToken,
        tokens.refreshToken
      );

      originalRequest.headers.Authorization =
        `Bearer ${tokens.accessToken}`;

      return apiClient(originalRequest);
    } catch (refreshError) {
      // Clear the session only when the backend rejects the
      // refresh token. Preserve it for temporary network errors.
      if (
        axios.isAxiosError(refreshError) &&
        (refreshError.response?.status === 401 ||
          refreshError.response?.status === 403)
      ) {
        await tokenStorage.clearTokens();
      }

      return Promise.reject(refreshError);
    } finally {
      refreshPromise = null;
    }
  }
);
