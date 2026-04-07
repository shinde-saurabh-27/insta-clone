import { RouterProvider } from "react-router"
import { AuthProvider } from "./features/auth/auth.context.jsx"
import {router} from "./app.routes.jsx"
import "./features/shared/global.scss"

const App = () => {
  return (
    <AuthProvider>
      <RouterProvider router={router}/>
    </AuthProvider>
  )
}

export default App
