import { createRoot } from "react-dom/client"

import { I18nextProvider } from "react-i18next"
import i18n from "./common/libs/i18n/index.ts"
import CustomerQueryProvider from "./common/providers/CustomQueryProvider.tsx"
import CustomRouterProvider from "./common/providers/RouterProvider.tsx"
import { Toaster } from "./components/ui/sonner.tsx"
import { TooltipProvider } from "./components/ui/tooltip.tsx"
import "./index.css"
import { ThemeProvider } from "./components/theme-provider.tsx"

createRoot(document.getElementById("root")!).render(
  <I18nextProvider i18n={i18n}>
    <ThemeProvider>
      <CustomerQueryProvider>
        <TooltipProvider>
          <CustomRouterProvider />
        </TooltipProvider>
        <Toaster
          position="top-right"
          closeButton
          theme="light"
          toastOptions={{
            classNames: {
              error: "text-red-600!",
            },
          }}
          visibleToasts={5}
        />
      </CustomerQueryProvider>
    </ThemeProvider>
  </I18nextProvider>
)
