import { RouterProvider } from "react-router/dom"
import router from "../routers"

export default function CustomRouterProvider() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}
