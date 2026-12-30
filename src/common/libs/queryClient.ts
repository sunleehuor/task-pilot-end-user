import { QueryClient } from "@tanstack/react-query"

export const QK = {
  AUTH: "auth",
}

// Create a client
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error: Error) => {
        const isNoInternetError = error.name == "NetworkError"
        if (isNoInternetError) return false
        return failureCount < 2
      },
      refetchOnMount: false,
      refetchOnWindowFocus: false,
      networkMode: "always",
    },
  },
})
