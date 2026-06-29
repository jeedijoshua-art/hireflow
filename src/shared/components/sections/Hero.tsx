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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const wordVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)",
      transition: { type: "spring" as const, damping: 20, stiffness: 200 }
    }
  }

  return (
    <section
      ref={containerRef}
      className="relative pt-24 pb-20 md:pt-32 md:pb-32 px-4 md:px-8 overflow-hidden"
    >
      {/* Neural Grid Background */}
      <div className="absolute inset-0 bg-zinc-950 pointer-events-none overflow-hidden">
        {/* Dynamic Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#27272a15_1px,transparent_1px),linear-gradient(to_bottom,#27272a15_1px,transparent_1px)] bg-[size:40px_40px] md:bg-[size:60px_60px] lg:bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_70%,transparent_100%)]" />

        {/* Glowing Neural Nodes */}
        <div className="absolute inset-0">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={`node-${i}`}
              className="absolute w-2 h-2 bg-teal-600 rounded-full blur-[2px]"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                opacity: 0.15
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.1, 0.2, 0.1]
              }}
              transition={{
                duration: 4 + Math.random() * 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Data Flow Particles */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => {
            const isHorizontal = Math.random() > 0.5;
            return (
              <motion.div
                key={`particle-${i}`}
                className={`absolute ${isHorizontal ? "h-[1px] w-24 bg-gradient-to-r from-transparent via-teal-500 to-transparent" : "w-[1px] h-24 bg-gradient-to-b from-transparent via-cyan-500 to-transparent"} opacity-30`}
                style={{
                  top: isHorizontal ? `${Math.floor(Math.random() * 20) * 5}%` : "-10%",
                  left: isHorizontal ? "-10%" : `${Math.floor(Math.random() * 20) * 5}%`,
                }}
                animate={{
                  x: isHorizontal ? ["0vw", "100vw"] : 0,
                  y: isHorizontal ? 0 : ["0vh", "100vh"],
                }}
                transition={{
                  duration: 20 + Math.random() * 20,
                  repeat: Infinity,
                  ease: "linear",
                  delay: Math.random() * 10,
                }}
              />
            )
          })}
        </div>

        {/* Soft Radial Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[50vh] max-w-[1000px] bg-teal-600/5 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] left-[20%] w-[40vw] h-[40vw] max-w-[600px] bg-cyan-500/5 blur-[150px] rounded-full" />
      </div>

      <div className="relative z-10 container mx-auto max-w-5xl text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-4 py-1.5 text-xs font-semibold text-muted-foreground mb-8 backdrop-blur-sm shadow-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-[pulse_2s_ease-in-out_infinite]" />
          AI-Powered Evaluation Platform
        </motion.div>

        {/* Headline */}
        <motion.h1 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-foreground mb-6 leading-[1.05]"
        >
          {headline.split(" ").map((word, i) => (
            <motion.span
              key={i}
              variants={wordVariants}
              className="inline-block mr-3 md:mr-4 last:mr-0"
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Evaluate communication, confidence, technical skills, and real-world
          experience — automatically, before the first human interview.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.5, type: "spring", stiffness: 300, damping: 20 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button to="/products" size="lg" variant="premium" className="w-full sm:w-auto min-w-[200px]">
            Launch Products
          </Button>
          <Button href="#how-it-works" variant="secondary" size="lg" showArrow={false} className="w-full sm:w-auto min-w-[160px]">
            Explore Platform
          </Button>
        </motion.div>

        {/* Visual Diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ y: visualY }}
          className="mt-20 mx-auto max-w-4xl"
        >
          <motion.div
            whileHover={{ rotateX: 4, rotateY: -4, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 250, damping: 25 }}
            style={{ perspective: 1200, transformStyle: "preserve-3d" }}
            className="rounded-2xl border border-border bg-card/60 backdrop-blur-xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] p-8 md:p-10 relative flex flex-col items-center gap-0 overflow-hidden"
          >
            {/* Grid bg */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:28px_28px] mix-blend-overlay" />

            {/* Glowing top border */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

            {/* Candidate node */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-14 h-14 bg-background rounded-full flex items-center justify-center border border-border shadow-md mb-3">
                <svg className="w-7 h-7 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <p className="font-semibold text-sm text-foreground">Candidate</p>
            </div>

            {/* Connector */}
            <div className="w-px h-10 bg-border relative">
              <motion.div 
                className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-primary to-transparent"
                animate={{ y: [0, 40] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              />
            </div>

            {/* "Choose Evaluation" pill */}
            <div className="relative z-10 rounded-full border border-border bg-background/80 backdrop-blur px-5 py-1.5 text-sm font-medium text-foreground shadow-sm">
              Choose Evaluation
            </div>

            <div className="w-px h-10 bg-border" />

            {/* Two product cards */}
            <div className="relative z-10 w-full max-w-xl grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="pointer-events-none absolute -top-0 left-1/4 right-1/4 h-px bg-border hidden sm:block" />

              {[
                { title: "AI Interview Analyzer", sub: "Behavioral & Communication" },
                { title: "Resume Intelligence", sub: "Technical & Experience" },
              ].map((card, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -6, scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="relative bg-background/80 backdrop-blur-md border border-border rounded-xl p-5 shadow-sm text-center group hover:shadow-md hover:border-primary/30"
                >
                  <div className="absolute -top-px left-1/2 -translate-x-1/2 w-px h-10 bg-border hidden sm:block" style={{ top: "-40px" }} />
                  <h3 className="font-semibold text-sm text-foreground mb-1 transition-colors group-hover:text-primary">{card.title}</h3>
                  <p className="text-xs text-muted-foreground">{card.sub}</p>
                </motion.div>
              ))}
            </div>

            <div className="w-px h-10 bg-border relative overflow-hidden">
               <motion.div 
                className="absolute -top-5 left-0 w-full h-5 bg-gradient-to-b from-primary to-transparent"
                animate={{ y: [0, 60] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear", delay: 0.5 }}
              />
            </div>

            {/* Insights node */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="relative z-10 flex items-center gap-3 border border-primary/30 bg-primary/10 rounded-xl px-6 py-3 shadow-[0_0_15px_rgba(var(--color-primary-rgb),0.2)]"
            >
              <svg className="w-5 h-5 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span className="font-semibold text-sm text-foreground">Insights & Reports</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
