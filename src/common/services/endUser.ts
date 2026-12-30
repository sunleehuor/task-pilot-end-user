import { useMutation } from "@tanstack/react-query"
import { api } from "../libs/api"
import type {
  IEndUserChangePasswordPayload,
  IEndUserUpdateProfilePayload,
  IProfile,
} from "../types/profile"
import type { IBaseErrorResponse, IBaseResponse } from "../types/request"

/**
 * Updates the authenticated end user's password via PATCH /api/v1/end-user/password.
 */
export function useEndUserChangePassword() {
  return useMutation<
    IBaseResponse<void>,
    IBaseErrorResponse,
    IEndUserChangePasswordPayload
  >({
    mutationFn: (payload: IEndUserChangePasswordPayload) =>
      api
        .patch("/v1/end-user/password", {
          json: payload,
        })
        .json(),
  })
}

/**
 * Updates the authenticated end user's profile (name and dob) via PUT /api/v1/end-user/profile.
 */
export function useEndUserUpdateProfile() {
  return useMutation<
    IBaseResponse<IProfile>,
    IBaseErrorResponse,
    IEndUserUpdateProfilePayload
  >({
    mutationFn: (payload: IEndUserUpdateProfilePayload) =>
      api
        .put("/v1/end-user/profile", {
          json: payload,
        })
        .json(),
  })
}
