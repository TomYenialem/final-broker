import apiClient from "../apiClient";
import authApiClient from "../authApiClient";
import {
  AuthResponse,
  RegisterDto,
  LoginDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  VerifyResetTokenDto,
  RefreshTokenDto,
  User,
} from "@/types/auth";

export const authApi = {
  // Register new user
  register: async (data: RegisterDto): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>("/auth/register", data);
    return response.data;
  },

  // Login user
  login: async (data: LoginDto): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>("/auth/login", data);
    return response.data;
  },

  // Refresh access token
  refreshToken: async (data: RefreshTokenDto): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>("/auth/refresh", data);
    return response.data;
  },

  // Forgot password - request reset
  forgotPassword: async (
    data: ForgotPasswordDto
  ): Promise<{ message: string }> => {
    const response = await apiClient.post<{ message: string }>(
      "/auth/forgot-password",
      data
    );
    return response.data;
  },

  // Verify reset token
  verifyResetToken: async (
    data: VerifyResetTokenDto
  ): Promise<{ valid: boolean; message: string }> => {
    const response = await apiClient.post<{ valid: boolean; message: string }>(
      "/auth/verify-reset-token",
      data
    );
    return response.data;
  },

  // Reset password with token
  resetPassword: async (
    data: ResetPasswordDto
  ): Promise<{ message: string }> => {
    const response = await apiClient.post<{ message: string }>(
      "/auth/reset-password",
      data
    );
    return response.data;
  },

  // Get current user profile (requires authentication)
  getMe: async (): Promise<User> => {
    const response = await authApiClient.get<User>("/auth/me");
    return response.data;
  },

  // Logout (clear tokens)
  logout: async (): Promise<void> => {
    // No backend endpoint needed, just clear local storage
    return Promise.resolve();
  },
};
