import { api } from "@/services/api/api";
import type { AuthSession } from "@/types/auth";

export const authApi = api.injectEndpoints({
  endpoints: (build) => ({
    me: build.query<AuthSession, void>({
      query: () => ({ url: "/api/auth/me", method: "GET" }),
      providesTags: ["Auth"],
    }),
    login: build.mutation<
      AuthSession,
      {
        email: string;
        password: string;
      }
    >({
      query: (body) => ({ url: "/api/auth/login", method: "POST", data: body }),
      invalidatesTags: ["Auth"],
    }),
    register: build.mutation<
      AuthSession,
      { username: string; email: string; password: string }
    >({
      query: (body) => ({
        url: "/api/auth/register",
        method: "POST",
        data: body,
      }),
      invalidatesTags: ["Auth"],
    }),
    logout: build.mutation<{ ok: true }, void>({
      query: () => ({ url: "/api/auth/logout", method: "POST" }),
      invalidatesTags: ["Auth"],
    }),
    forgotPassword: build.mutation<{ ok: true }, { email: string }>({
      query: (body) => ({
        url: "/api/auth/forgot-password",
        method: "POST",
        data: body,
      }),
    }),
    resetPassword: build.mutation<
      { ok: true },
      { token: string; password: string }
    >({
      query: (body) => ({
        url: "/api/auth/reset-password",
        method: "POST",
        data: body,
      }),
    }),
  }),
});

export const {
  useMeQuery,
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
} = authApi;

