import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { authApi } from "@/lib/api/auth";
import {
  RegisterDto,
  LoginDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  AuthResponse,
} from "@/types/auth";

// Query keys
export const authKeys = {
  all: ["auth"] as const,
  me: () => [...authKeys.all, "me"] as const,
};

// Hook to get current user
export const useMe = () => {
  const { isAuthenticated } = useAuthStore();

  return useQuery({
    queryKey: authKeys.me(),
    queryFn: authApi.getMe,
    enabled: isAuthenticated,
    retry: false,
  });
};

// Hook for register
export const useRegister = () => {
  const router = useRouter();
  const { setAuth } = useAuthStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: RegisterDto) => authApi.register(data),
    onSuccess: (data: AuthResponse) => {
      setAuth(data.user, data.accessToken, data.refreshToken);
      queryClient.setQueryData(authKeys.me(), data.user);
      router.push("/");
    },
  });
};

// Hook for login
export const useLogin = () => {
  const router = useRouter();
  const { setAuth } = useAuthStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: LoginDto) => authApi.login(data),
    onSuccess: (data: AuthResponse) => {
      setAuth(data.user, data.accessToken, data.refreshToken);
      queryClient.setQueryData(authKeys.me(), data.user);
      router.push("/");
    },
  });
};

// Hook for logout
export const useLogout = () => {
  const router = useRouter();
  const { logout } = useAuthStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      logout();
      queryClient.clear();
      router.push("/auth/login");
    },
  });
};

// Hook for forgot password
export const useForgotPassword = () => {
  return useMutation({
    mutationFn: (data: ForgotPasswordDto) => authApi.forgotPassword(data),
  });
};

// Hook for reset password
export const useResetPassword = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: ResetPasswordDto) => authApi.resetPassword(data),
    onSuccess: () => {
      router.push("/auth/login");
    },
  });
};

// Hook to check if user is authenticated
export const useIsAuthenticated = () => {
  const { isAuthenticated, user, _hasHydrated } = useAuthStore();
  return { isAuthenticated, user, hasHydrated: _hasHydrated };
};
