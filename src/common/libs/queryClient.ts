import { QueryClient } from "@tanstack/react-query"

export const QK = {
  AUTH: "auth",
}

const RETRY_ATTEMPT = 2

// Create a client
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        const isNoInternetError = error.name == "NetworkError"
        if (isNoInternetError) return false
        return failureCount < RETRY_ATTEMPT
      },
      refetchOnMount: false,
      refetchOnWindowFocus: false,
      networkMode: "always",
    },
  },
})
