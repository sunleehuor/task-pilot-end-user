export interface IProfile {
  uuid: string
  phoneCode: string
  phoneNumber: string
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
