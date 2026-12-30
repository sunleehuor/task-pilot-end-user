export const OTP_PURPOSE = {
  REGISTER: "REGISTER",
  FORGOT_PASSWORD: "FORGOT_PASSWORD",
} as const

export type IOtpPurpose = (typeof OTP_PURPOSE)[keyof typeof OTP_PURPOSE]

export interface IAuthLoginForm {
  phoneCode: string
  phoneNumber: string
  password: string
}

export interface IAuthRegisterForm {
  phoneCode: string
  phoneNumber: string
  password: string
  name?: string | null
}

export interface IAuthEmailLoginForm {
  email: string
  password: string
}

export interface IAuthEmailRegisterForm {
  email: string
  password: string
  name?: string | null
}

export interface IAuthEmailVerifyOtpForm {
  email: string
  otp: string
}

export interface IAuthEmailResendOtpForm {
  email: string
  purpose: IOtpPurpose
}

export interface IAuthForgotPasswordForm {
  email: string
}

export interface IAuthResetPasswordForm {
  email: string
  otp: string
  newPassword: string
}

export interface IAUthLoginRes {
  accessToken: string
  refreshToken: string
  expiredIn: number
}

export interface IAuthRefreshForm {
  refreshToken: string
}
