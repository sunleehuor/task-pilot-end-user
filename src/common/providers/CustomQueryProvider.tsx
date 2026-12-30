import { QueryClientProvider } from "@tanstack/react-query"
import { queryClient } from "../libs/queryClient"

export default function CustomerQueryProvider({ children }: any) {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}
