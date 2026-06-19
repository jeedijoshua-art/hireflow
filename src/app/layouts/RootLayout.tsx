import { Outlet } from "react-router-dom"
import { Navbar } from "../../shared/components/Navbar"
import { Footer } from "../../shared/components/Footer"

export function RootLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
