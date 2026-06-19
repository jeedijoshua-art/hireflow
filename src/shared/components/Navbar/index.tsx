import { Moon, Sun, Menu, X } from "lucide-react"
import { useTheme } from "../../../app/providers/theme-provider"
import { Link, useLocation } from "react-router-dom"
import { Button } from "../Button"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

const navLinks = [
  { label: "Products", to: "/products" },
  { label: "How It Works", to: "/#how-it-works" },
  { label: "Insights", to: "/#insights" },
  { label: "Security", to: "/#security" },
]

export function Navbar() {
  const { theme, setTheme } = useTheme()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 md:px-8 flex h-[72px] items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 font-bold text-lg tracking-tight shrink-0">
          <motion.div
            whileHover={{ rotate: 90 }}
            transition={{ duration: 0.3 }}
            className="w-8 h-8 bg-foreground text-background rounded-md flex items-center justify-center"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4v16"/><path d="M20 4v16"/><path d="M4 12h16"/>
            </svg>
          </motion.div>
          HireFlow
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1 flex-1 justify-center">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to || (link.to.startsWith("/#") && location.pathname === "/")
            return (
              <Link
                key={link.to}
                to={link.to}
                className={[
                  "px-4 py-2 rounded-full text-sm font-medium transition-colors",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
                ].join(" ")}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Theme Toggle */}
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="relative w-[52px] h-[30px] rounded-full bg-muted border border-border flex items-center px-1 transition-colors hover:bg-muted/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
            aria-label="Toggle theme"
          >
            <motion.div
              layout
              className="w-[22px] h-[22px] bg-background rounded-full shadow-sm flex items-center justify-center text-foreground"
              initial={false}
              animate={{ x: theme === "dark" ? 22 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === "dark" ? (
                  <motion.div
                    key="moon"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Moon className="w-3 h-3" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="sun"
                    initial={{ opacity: 0, rotate: 90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -90 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Sun className="w-3 h-3" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </button>

          {/* Book Demo CTA – Desktop */}
          <div className="hidden md:block">
            <Button href="#demo" size="sm" showArrow={false} className="font-semibold">
              Book Demo
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 rounded-md hover:bg-muted transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-border bg-background"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 pb-1">
                <Button href="#demo" size="sm" className="w-full justify-center" showArrow={false}>
                  Book Demo
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
