export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  displayName: string;
}

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
  role: string;
}

export interface LoginResponse {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: string;
}

export interface RegisterResponse {
  user: {
    id: string;
    email: string;
    display_name: string;
  };
  verification: {
    required: boolean;
    delivery: string;
  };
}

export interface RefreshRequest {
  refreshToken: string;
}

export interface RefreshResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
}

export interface LogoutRequest {
  refreshToken: string;
}

export interface ApiErrorResponse {
  error?: {
    code: string;
    message: string;
  };
}
