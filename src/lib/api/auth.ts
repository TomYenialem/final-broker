import { apiClient, authApiClient } from "@/lib/authApiClient";
import {
  RegisterDto,
  LoginDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  AuthResponse,
  User,
} from "@/types/auth";

export const authApi = {
  // Register a new user
  register: async (data: RegisterDto): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>("/auth/register", data);
    return response.data;
  },

  // Login user
  login: async (data: LoginDto): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>("/auth/login", data);
    return response.data;
  },

  // Logout user (client-side only)
  logout: async (): Promise<void> => {
    // Logout is handled client-side by clearing tokens
    return Promise.resolve();
  },

  // Get current user
  getMe: async (): Promise<User> => {
    const response = await authApiClient.get<User>("/auth/me");
    return response.data;
  },

  // Forgot password
  forgotPassword: async (
    data: ForgotPasswordDto
  ): Promise<{ message: string }> => {
    const response = await apiClient.post<{ message: string }>(
      "/auth/forgot-password",
      data
    );
    return response.data;
  },

  // Reset password
  resetPassword: async (
    data: ResetPasswordDto
  ): Promise<{ message: string }> => {
    const response = await apiClient.post<{ message: string }>(
      "/auth/reset-password",
      data
    );
    return response.data;
  },

  // Refresh token
  refreshToken: async (
    refreshToken: string
  ): Promise<{ accessToken: string; refreshToken: string }> => {
    const response = await apiClient.post<{
      accessToken: string;
      refreshToken: string;
    }>("/auth/refresh", {
      refreshToken,
    });
    return response.data;
  },

  // Verify reset token
  verifyResetToken: async (data: {
    token: string;
  }): Promise<{ valid: boolean }> => {
    const response = await apiClient.post<{ valid: boolean }>(
      "/auth/verify-reset-token",
      data
    );
    return response.data;
  },
};
