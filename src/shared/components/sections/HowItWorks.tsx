import { motion } from "framer-motion"

const steps = [
  {
    number: "01",
    title: "Select Product",
    description: "Choose the AI Interview Analyzer or Resume Intelligence Interviewer.",
  },
  {
    number: "02",
    title: "Invite Candidate",
    description: "Send a secure, single-use link — no account required for candidates.",
  },
  {
    number: "03",
    title: "AI Evaluation",
    description: "Our AI engine conducts the assessment and captures deep signal data.",
  },
  {
    number: "04",
    title: "Hiring Decision",
    description: "Review the structured report and make a data-backed hiring decision.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-background border-t border-border">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Process</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">The Hiring Journey</h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            A seamless, four-step process from signup to confident hiring decision.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Animated connector line (desktop only) */}
          <div className="absolute top-8 left-0 right-0 hidden lg:flex items-center px-[8%] pointer-events-none">
            <div className="flex-1 h-px bg-border overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1.6, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-primary/30 to-primary/60 origin-left"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="relative z-10 flex flex-col items-center text-center lg:items-center lg:text-center group"
              >
                <motion.div
                  whileHover={{ scale: 1.08, rotate: 3 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className="w-16 h-16 rounded-2xl bg-background border-2 border-border shadow-sm flex items-center justify-center text-xl font-bold mb-5 group-hover:border-primary group-hover:text-primary transition-colors duration-200"
                >
                  {step.number}
                </motion.div>
                <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
