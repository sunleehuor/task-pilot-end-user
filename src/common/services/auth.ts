import { useMutation, useQuery } from "@tanstack/react-query"
import { api } from "../libs/api"
import { QK } from "../libs/queryClient"
import type {
  IAuthEmailLoginForm,
  IAuthEmailRegisterForm,
  IAuthEmailResendOtpForm,
  IAuthEmailVerifyOtpForm,
  IAuthForgotPasswordForm,
  IAuthLoginForm,
  IAuthRegisterForm,
  IAuthResetPasswordForm,
  IAUthLoginRes,
} from "../types/auth"
import type { IProfile } from "../types/profile"
import type { IBaseErrorResponse, IBaseResponse } from "../types/request"

export function useAuthLogin() {
  return useMutation<
    IBaseResponse<IAUthLoginRes>,
    IBaseErrorResponse,
    IAuthLoginForm
  >({
    mutationFn: (payload: IAuthLoginForm) =>
      api
        .post("/v1/auth/login", {
          json: payload,
        })
        .json(),
  })
}

export function useAuthRegister() {
  return useMutation<
    IBaseResponse<IAUthLoginRes>,
    IBaseErrorResponse,
    IAuthRegisterForm
  >({
    mutationFn: (payload: IAuthRegisterForm) =>
      api
        .post("/v1/auth/register", {
          json: payload,
        })
        .json(),
  })
}

export function useAuthEmailLogin() {
  return useMutation<
    IBaseResponse<IAUthLoginRes>,
    IBaseErrorResponse,
    IAuthEmailLoginForm
  >({
    mutationFn: (payload: IAuthEmailLoginForm) =>
      api
        .post("/v1/auth/email/login", {
          json: payload,
        })
        .json(),
  })
}

export function useAuthEmailRegister() {
  return useMutation<
    IBaseResponse<void>,
    IBaseErrorResponse,
    IAuthEmailRegisterForm
  >({
    mutationFn: (payload: IAuthEmailRegisterForm) =>
      api
        .post("/v1/auth/email/register", {
          json: payload,
        })
        .json(),
  })
}

export function useAuthEmailVerifyOtp() {
  return useMutation<
    IBaseResponse<IAUthLoginRes>,
    IBaseErrorResponse,
    IAuthEmailVerifyOtpForm
  >({
    mutationFn: (payload: IAuthEmailVerifyOtpForm) =>
      api
        .post("/v1/auth/email/register/verify", {
          json: payload,
        })
        .json(),
  })
}

export function useAuthEmailResendOtp() {
  return useMutation<
    IBaseResponse<void>,
    IBaseErrorResponse,
    IAuthEmailResendOtpForm
  >({
    mutationFn: (payload: IAuthEmailResendOtpForm) =>
      api
        .post("/v1/auth/email/otp/resend", {
          json: payload,
        })
        .json(),
  })
}

export function useAuthForgotPassword() {
  return useMutation<
    IBaseResponse<void>,
    IBaseErrorResponse,
    IAuthForgotPasswordForm
  >({
    mutationFn: (payload: IAuthForgotPasswordForm) =>
      api
        .post("/v1/auth/email/forgot-password", {
          json: payload,
        })
        .json(),
  })
}

export function useAuthResetPassword() {
  return useMutation<
    IBaseResponse<void>,
    IBaseErrorResponse,
    IAuthResetPasswordForm
  >({
    mutationFn: (payload: IAuthResetPasswordForm) =>
      api
        .post("/v1/auth/email/reset-password", {
          json: payload,
        })
        .json(),
  })
}

export function useAuthMe(enabled: boolean = true) {
  return useQuery<IBaseResponse<IProfile>, IBaseErrorResponse>({
    queryKey: [QK.AUTH, "me"],
    queryFn: () => api.get("/v1/auth/me").json(),
    enabled,
    staleTime: 60_000,
    gcTime: 10 * 60_000,
    retry: 1,
  })
}
