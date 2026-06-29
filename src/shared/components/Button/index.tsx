import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { useRef, useState } from "react"

interface ButtonProps {
  children: ReactNode
  href?: string
  to?: string
  onClick?: () => void
  variant?: "primary" | "secondary" | "outline" | "ghost" | "premium"
  size?: "sm" | "md" | "lg"
  className?: string
  showArrow?: boolean
  disabled?: boolean
  type?: "button" | "submit" | "reset"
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
  type = "button",
}: ButtonProps) {
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement | any>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current || disabled) return
    const { clientX, clientY } = e
    const { height, width, left, top } = ref.current.getBoundingClientRect()
    const middleX = clientX - (left + width / 2)
    const middleY = clientY - (top + height / 2)
    setPosition({ x: middleX * 0.15, y: middleY * 0.15 })
  }

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 })
  }

  const sizeClasses = {
    sm: "h-10 px-5 text-sm",
    md: "h-14 px-8 text-sm",
    lg: "h-14 px-10 text-base", 
  }

  const baseClasses = [
    "relative inline-flex items-center justify-center rounded-full font-semibold tracking-tight",
    "transition-all duration-300 ease-out",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "overflow-hidden group select-none",
    disabled ? "opacity-50 pointer-events-none" : "cursor-pointer",
    sizeClasses[size],
  ].join(" ")

  const variantClasses = {
    primary: [
      "bg-teal-600 text-white",
      "shadow-[0_4px_14px_0_rgba(13,148,136,0.39)]",
      "hover:shadow-[0_6px_20px_rgba(13,148,136,0.5)] hover:bg-teal-500",
    ].join(" "),
    premium: [
      "bg-teal-600 text-white",
      "shadow-[0_4px_14px_0_rgba(13,148,136,0.39)]",
      "hover:shadow-[0_6px_20px_rgba(13,148,136,0.5)] hover:bg-teal-500",
    ].join(" "),
    secondary: [
      "bg-zinc-800/40 backdrop-blur-md text-foreground border border-zinc-700",
      "hover:border-cyan-500/50 hover:bg-zinc-800/60 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all duration-300",
    ].join(" "),
    outline: [
      "bg-zinc-800/40 backdrop-blur-md text-foreground border border-zinc-700",
      "hover:border-cyan-500/50 hover:bg-zinc-800/60 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all duration-300",
    ].join(" "),
    ghost: [
      "bg-transparent text-foreground",
      "hover:bg-zinc-800/50",
    ].join(" "),
  }

  const inner = (
    <>
      <span className="relative z-10 flex items-center gap-2 whitespace-nowrap">
        {children}
        {showArrow && (
          <ArrowRight
            className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden
          />
        )}
      </span>
    </>
  )

  const motionProps = {
    animate: { x: position.x, y: position.y },
    whileHover: { scale: disabled ? 1 : 1.03, y: disabled ? 0 : -2 },
    whileTap: { scale: disabled ? 1 : 0.98, y: 0 },
    transition: { type: "spring" as const, stiffness: 400, damping: 25 },
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
  }

  const combinedClass = `${baseClasses} ${variantClasses[variant]} ${className}`

  if (to) {
    const MotionLink = motion.create(Link)
    return (
      <MotionLink to={to} className={combinedClass} onClick={onClick} ref={ref} {...motionProps}>
        {inner}
      </MotionLink>
    )
  }

  if (href) {
    return (
      <motion.a href={href} className={combinedClass} onClick={onClick} ref={ref} {...motionProps}>
        {inner}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      className={combinedClass}
      onClick={onClick}
      disabled={disabled}
      ref={ref}
      {...motionProps}
    >
      {inner}
    </motion.button>
  )
}
