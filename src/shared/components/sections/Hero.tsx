import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "../Button"
import { useRef } from "react"

export function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 80])

  const headline = "AI-Powered Candidate Evaluation."

  return (
    <section
      ref={containerRef}
      className="relative pt-24 pb-20 md:pt-32 md:pb-32 px-4 md:px-8 overflow-hidden"
    >
      {/* Subtle bg gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-muted/30 via-background to-background" />

      <div className="relative z-10 container mx-auto max-w-5xl text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-4 py-1.5 text-xs font-semibold text-muted-foreground mb-8 backdrop-blur-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          AI-Powered Evaluation Platform
        </motion.div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-foreground mb-6 leading-[1.08]">
          {headline.split(" ").map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
              className="inline-block mr-2 md:mr-3"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.5 }}
          className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Evaluate communication, confidence, technical skills, and real-world
          experience — automatically, before the first human interview.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Button to="/products" size="lg">
            Launch Products
          </Button>
          <Button href="#demo" variant="outline" size="lg" showArrow={false}>
            Book Demo
          </Button>
        </motion.div>

        {/* Visual Diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          style={{ y: visualY }}
          className="mt-20 mx-auto max-w-4xl"
        >
          <motion.div
            whileHover={{ rotateX: 4, rotateY: -4 }}
            transition={{ type: "spring", stiffness: 250, damping: 20 }}
            style={{ perspective: 1200, transformStyle: "preserve-3d" }}
            className="rounded-2xl border border-border bg-card shadow-2xl p-8 md:p-10 relative flex flex-col items-center gap-0"
          >
            {/* Grid bg */}
            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:28px_28px]" />

            {/* Candidate node */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-14 h-14 bg-muted rounded-full flex items-center justify-center border-2 border-border shadow-sm mb-3">
                <svg className="w-7 h-7 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <p className="font-semibold text-sm text-foreground">Candidate</p>
            </div>

            {/* Connector */}
            <div className="w-px h-10 bg-border" />

            {/* "Choose Evaluation" pill */}
            <div className="relative z-10 rounded-full border border-border bg-muted/50 px-5 py-1.5 text-sm font-medium text-foreground">
              Choose Evaluation
            </div>

            <div className="w-px h-10 bg-border" />

            {/* Two product cards */}
            <div className="relative z-10 w-full max-w-xl grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Horizontal connector line (desktop) */}
              <div className="pointer-events-none absolute -top-0 left-1/4 right-1/4 h-px bg-border hidden sm:block" />

              {[
                { title: "AI Interview Analyzer", sub: "Behavioral & Communication" },
                { title: "Resume Intelligence", sub: "Technical & Experience" },
              ].map((card, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="relative bg-background border border-border rounded-xl p-5 shadow-sm text-center group"
                >
                  {/* Top connector */}
                  <div className="absolute -top-px left-1/2 -translate-x-1/2 w-px h-10 bg-border hidden sm:block" style={{ top: "-40px" }} />
                  <h3 className="font-semibold text-sm text-foreground mb-1">{card.title}</h3>
                  <p className="text-xs text-muted-foreground">{card.sub}</p>
                </motion.div>
              ))}
            </div>

            <div className="w-px h-10 bg-border" />

            {/* Insights node */}
            <div className="relative z-10 flex items-center gap-3 border border-primary/30 bg-primary/5 rounded-xl px-6 py-3 shadow-sm">
              <svg className="w-5 h-5 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span className="font-semibold text-sm text-foreground">Insights & Reports</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
