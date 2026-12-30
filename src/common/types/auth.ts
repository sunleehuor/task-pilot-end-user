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

export interface IAUthLoginRes {
  accessToken: string
  refreshToken: string
  expiredIn: number
}

export interface IAuthRefreshForm {
  refreshToken: string
}
