import { motion } from "framer-motion"

const metrics = [
  { label: "Communication", value: "Excellent", color: "text-blue-500 bg-blue-500/10" },
  { label: "Confidence", value: "High", color: "text-purple-500 bg-purple-500/10" },
  { label: "Eye Contact", value: "Strong", color: "text-emerald-500 bg-emerald-500/10" },
  { label: "Tech Skills", value: "Verified", color: "text-orange-500 bg-orange-500/10" },
]

const benefits = [
  {
    title: "Standardized Scoring",
    desc: "Every candidate is evaluated against the same objective criteria—eliminating unconscious bias.",
  },
  {
    title: "Behavioral Mapping",
    desc: "Automatically track confidence, eye contact, and communication clarity across the full interview.",
  },
  {
    title: "Technical Validation",
    desc: "Verify claimed skills against dynamic, adaptive follow-up questioning tailored to each resume.",
  },
]

export function Insights() {
  return (
    <section id="insights" className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Analytics</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-5">
              Deep Behavioral & Technical Insights
            </h2>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              Move beyond gut feelings. HireFlow produces objective, standardized data on every
              candidate's performance, communication style, and technical depth.
            </p>

            <ul className="space-y-7">
              {benefits.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="flex gap-4"
                >
                  <div className="mt-0.5 w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right column: dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Glow */}
            <div className="pointer-events-none absolute inset-0 -m-8 rounded-3xl bg-violet-500/10 blur-2xl opacity-60" />

            <div className="relative bg-background border border-border rounded-2xl shadow-xl p-6 space-y-4">
              {/* Score card */}
              <div className="p-5 rounded-xl bg-muted/50 border border-border">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-1">Overall Score</p>
                    <div className="flex items-end gap-2">
                      <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="text-5xl font-bold tracking-tighter"
                      >
                        86
                      </motion.span>
                      <span className="text-muted-foreground mb-1 text-sm">/ 100</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-green-600 bg-green-500/10 border border-green-500/20 rounded-full px-3 py-1">
                    +12% vs avg
                  </span>
                </div>
                <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "86%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.4 }}
                    className="h-full rounded-full bg-gradient-to-r from-violet-500/70 to-violet-500"
                  />
                </div>
              </div>

              {/* Metric pills */}
              <div className="grid grid-cols-2 gap-3">
                {metrics.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.08 }}
                    whileHover={{ y: -3 }}
                    className="bg-background border border-border rounded-xl p-4 flex flex-col gap-1"
                  >
                    <span className="text-xs text-muted-foreground">{m.label}</span>
                    <span className={`text-sm font-bold rounded-md px-2 py-0.5 self-start ${m.color}`}>
                      {m.value}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Recommendation bar */}
              <div className="flex items-center gap-3 p-4 rounded-xl border border-green-500/20 bg-green-500/5">
                <div className="w-8 h-8 rounded-full bg-green-500/20 text-green-600 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-green-700 dark:text-green-400">Recommended: Strong Hire</p>
                  <p className="text-[11px] text-muted-foreground">Based on 47 evaluated data points</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
