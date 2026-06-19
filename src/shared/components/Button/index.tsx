import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import type { ReactNode } from "react"
import { Link } from "react-router-dom"

interface ButtonProps {
  children: ReactNode
  href?: string
  to?: string
  onClick?: () => void
  variant?: "primary" | "secondary" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
  className?: string
  showArrow?: boolean
  disabled?: boolean
}

export function Button({
  children,
  href,
  to,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  showArrow = true,
  disabled = false,
}: ButtonProps) {
  const sizeClasses = {
    sm: "h-10 px-5 text-sm",
    md: "h-14 px-8 text-sm",
    lg: "h-16 px-10 text-base",
  }

  const baseClasses = [
    "relative inline-flex items-center justify-center rounded-full font-semibold tracking-tight",
    "transition-all duration-200 ease-out",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2",
    "overflow-hidden group cursor-pointer select-none",
    "disabled:opacity-50 disabled:pointer-events-none",
    sizeClasses[size],
  ].join(" ")

  const variantClasses = {
    primary: [
      "bg-foreground text-background",
      "shadow-[0_1px_3px_rgba(0,0,0,0.12),0_4px_12px_rgba(0,0,0,0.08)]",
      "hover:shadow-[0_4px_20px_rgba(0,0,0,0.18),0_8px_32px_rgba(0,0,0,0.12)]",
    ].join(" "),
    secondary: [
      "bg-muted text-foreground border border-border",
      "hover:bg-muted/80",
    ].join(" "),
    outline: [
      "bg-transparent text-foreground border border-border",
      "hover:bg-muted/60",
    ].join(" "),
    ghost: [
      "bg-transparent text-foreground",
      "hover:bg-muted/60",
    ].join(" "),
  }

  const shimmer = variant === "primary" ? (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/15 to-transparent"
    />
  ) : null

  const inner = (
    <>
      {shimmer}
      <span className="relative z-10 flex items-center gap-2 whitespace-nowrap">
        {children}
        {showArrow && (
          <ArrowRight
            className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden
          />
        )}
      </span>
    </>
  )

  const motionProps = {
    whileHover: { y: disabled ? 0 : -2, scale: disabled ? 1 : 1.01 },
    whileTap: { scale: disabled ? 1 : 0.98 },
    transition: { type: "spring" as const, stiffness: 400, damping: 25 },
  }

  const combinedClass = `${baseClasses} ${variantClasses[variant]} ${className}`

  if (to) {
    const MotionLink = motion.create(Link)
    return (
      <MotionLink to={to} className={combinedClass} onClick={onClick} {...motionProps}>
        {inner}
      </MotionLink>
    )
  }

  if (href) {
    return (
      <motion.a href={href} className={combinedClass} onClick={onClick} {...motionProps}>
        {inner}
      </motion.a>
    )
  }

  return (
    <motion.button
      className={combinedClass}
      onClick={onClick}
      disabled={disabled}
      {...motionProps}
    >
      {inner}
    </motion.button>
  )
}
