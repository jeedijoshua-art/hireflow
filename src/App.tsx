import { RouterProvider } from "react-router-dom"
import { router } from "./app/router"
import { ThemeProvider } from "./app/providers/theme-provider"

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="hireflow-theme">
      <RouterProvider router={router} />
    </ThemeProvider>
  )
}

export default App
