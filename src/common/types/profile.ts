export interface IProfile {
  uuid: string
  email?: string | null
  phoneCode?: string | null
  phoneNumber?: string | null
  name: string | null
  dob: string | null
  enabled: boolean
  createdAt: string
  updatedAt: string
}

export interface IEndUserChangePasswordPayload {
  oldPassword: string
  newPassword: string
}

export interface IEndUserUpdateProfilePayload {
  name?: string | null
  dob?: string | null
}
