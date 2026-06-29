import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { Button } from "../Button"
import { Link, useLocation } from "react-router-dom"

const navItems = [
  { name: "Products", href: "/products", isRoute: true },
  { name: "How It Works", href: "#how-it-works", isRoute: false },
  { name: "Insights", href: "#insights", isRoute: false },
  { name: "Security", href: "#security", isRoute: false },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const location = useLocation()
  const isHomePage = location.pathname === "/"

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)

      if (isHomePage) {
        // Scroll spy for active section
        const sections = navItems.filter(item => !item.isRoute).map(item => item.href.substring(1))
        let current = ""
        
        for (const section of sections) {
          const element = document.getElementById(section)
          if (element) {
            const rect = element.getBoundingClientRect()
            if (rect.top <= 100 && rect.bottom >= 100) {
              current = `#${section}`
              break
            }
          }
        }
        setActiveSection(current)
      } else {
        if (location.pathname === "/products") setActiveSection("/products")
      }
    }
    
    window.addEventListener("scroll", handleScroll)
    handleScroll() // initial check
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isHomePage, location.pathname])

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#") && isHomePage) {
      e.preventDefault()
      const element = document.querySelector(href)
      if (element) {
        const top = element.getBoundingClientRect().top + window.scrollY - 80 // offset for sticky nav
        window.scrollTo({ top, behavior: "smooth" })
      }
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? "bg-background/70 backdrop-blur-xl border-b border-border shadow-sm py-3" 
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 max-w-7xl flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 z-50 relative group">
            <div className="w-8 h-8 bg-foreground rounded-lg flex items-center justify-center shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
              <span className="text-background font-bold text-lg leading-none mt-[-2px]">H</span>
            </div>
            <span className="font-bold text-lg tracking-tight">HireFlow</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-muted/50 p-1.5 rounded-full border border-border/50 backdrop-blur-md">
            {navItems.map((item) => {
              const isActive = activeSection === item.href
              return (
                <div key={item.name} className="relative">
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-background shadow-sm rounded-full pointer-events-none"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  {item.isRoute ? (
                    <Link
                      to={item.href}
                      className={`relative px-5 py-2 text-sm font-medium rounded-full transition-colors z-10 ${
                        isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <a
                      href={isHomePage ? item.href : `/${item.href}`}
                      onClick={(e) => scrollToSection(e, item.href)}
                      className={`relative px-5 py-2 text-sm font-medium rounded-full transition-colors z-10 ${
                        isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {item.name}
                    </a>
                  )}
                </div>
              )
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-3 py-2">
              Log in
            </Link>
            <Button to="/products" size="sm" variant="premium" className="font-semibold px-5">
              Launch Products
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden relative z-50 p-2 -mr-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl md:hidden flex flex-col pt-24 px-6 pb-6 overflow-y-auto"
          >
            <div className="flex flex-col gap-4 mb-8">
              {navItems.map((item) => (
                item.isRoute ? (
                   <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-2xl font-bold tracking-tight py-2 border-b border-border/50 text-foreground"
                  >
                    {item.name}
                  </Link>
                ) : (
                  <a
                    key={item.name}
                    href={isHomePage ? item.href : `/${item.href}`}
                    onClick={(e) => scrollToSection(e, item.href)}
                    className="text-2xl font-bold tracking-tight py-2 border-b border-border/50 text-foreground"
                  >
                    {item.name}
                  </a>
                )
              ))}
            </div>
            
            <div className="mt-auto flex flex-col gap-3">
               <Link 
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-4 text-center text-lg font-medium border border-border rounded-xl text-foreground hover:bg-muted transition-colors"
               >
                Log in
               </Link>
               <Button to="/products" size="lg" variant="premium" className="w-full justify-center text-lg">
                Launch Products
               </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
