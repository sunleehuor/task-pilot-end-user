import { useMutation, useQuery } from "@tanstack/react-query"
import { api } from "../libs/api"
import { QK } from "../libs/queryClient"
import type {
  IAuthLoginForm,
  IAuthRegisterForm,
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
