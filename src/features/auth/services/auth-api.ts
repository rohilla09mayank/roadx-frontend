import { apiClient } from "@/services/api/client";

import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  RefreshRequest,
  RefreshResponse,
  LogoutRequest,
} from "../types/auth.types";

export const authApi = {
  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse>(
      "/auth/login",
      data
    );

    return response.data;
  },

  async register(data: RegisterRequest): Promise<RegisterResponse> {
    const response = await apiClient.post<RegisterResponse>(
      "/auth/register",
      data
    );

    return response.data;
  },

  async refresh(data: RefreshRequest): Promise<RefreshResponse> {
    const response = await apiClient.post<RefreshResponse>(
      "/auth/refresh",
      data
    );

    return response.data;
  },

  async logout(data: LogoutRequest): Promise<void> {
    await apiClient.post("/auth/logout", data);
  },
};
