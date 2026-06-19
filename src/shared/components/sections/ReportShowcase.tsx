import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { FileText, CheckCircle2, AlertCircle } from "lucide-react"
import { Button } from "../Button"

const reportItems = [
  "Executive Summary & Hiring Recommendation",
  "Technical Depth vs Required Skills",
  "Behavioral & Communication Breakdown",
  "Transcript Snippets & Key Moments",
]

export function ReportShowcase() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [40, -40])
  const y2 = useTransform(scrollYProgress, [0, 1], [90, -90])

  return (
    <section ref={containerRef} className="py-24 md:py-32 overflow-hidden bg-muted/20 border-t border-border">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-16 xl:gap-24">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 max-w-xl"
          >
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Reports</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-5">
              Comprehensive Hiring Reports
            </h2>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              Every evaluation generates a rich, structured PDF report. Share it with hiring managers to
              align on candidates before scheduling follow-up interviews.
            </p>

            <ul className="space-y-4 mb-10">
              {reportItems.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <FileText className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-sm font-medium text-foreground">{item}</span>
                </motion.li>
              ))}
            </ul>

            <Button variant="outline" size="md" showArrow={false}>
              Download Sample Report
            </Button>
          </motion.div>

          {/* Right: stacked report mockups with parallax */}
          <div className="lg:w-1/2 relative w-full h-[540px] flex items-center justify-center">
            {/* Glow */}
            <div className="pointer-events-none absolute inset-0 rounded-full bg-primary/5 blur-3xl opacity-60" />

            {/* Background (shadow) report */}
            <motion.div
              style={{ y: y2, x: 28, scale: 0.92, rotateY: -8 }}
              className="absolute z-10 w-full max-w-sm bg-muted/40 border border-border/50 shadow-lg rounded-xl p-5 opacity-60 blur-[0.5px] pointer-events-none"
            >
              <div className="h-3 w-1/3 bg-border rounded mb-5" />
              <div className="space-y-2 mb-5">
                {[100, 90, 75].map((w) => (
                  <div key={w} className="h-2 bg-border/50 rounded" style={{ width: `${w}%` }} />
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="h-16 bg-border/30 rounded" />
                <div className="h-16 bg-border/30 rounded" />
              </div>
            </motion.div>

            {/* Foreground report */}
            <motion.div
              style={{ y: y1, rotateY: -3, rotateX: 2 }}
              className="absolute z-20 w-full max-w-sm bg-background border border-border shadow-2xl rounded-xl p-6 flex flex-col gap-4"
            >
              {/* Header */}
              <div className="flex justify-between items-start pb-4 border-b border-border">
                <div>
                  <h3 className="font-bold text-base">Candidate Report</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">Alex Johnson · Senior Frontend Eng.</p>
                </div>
                <span className="text-sm font-bold text-green-600 bg-green-500/10 rounded-full px-3 py-1">
                  Strong Hire
                </span>
              </div>

              {/* Technical bar section */}
              <div className="bg-muted/40 border border-border rounded-lg p-4">
                <p className="text-[11px] font-bold uppercase text-muted-foreground tracking-wide mb-3">
                  Technical Evaluation
                </p>
                {[
                  { label: "React / Next.js", pct: "90%" },
                  { label: "System Design", pct: "76%" },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-3 mb-2 last:mb-0">
                    <span className="text-xs text-foreground flex-1">{row.label}</span>
                    <div className="w-28 bg-muted h-1.5 rounded-full overflow-hidden">
                      <div className="bg-primary h-full rounded-full" style={{ width: row.pct }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Strengths / Areas */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-green-500/25 bg-green-500/8 p-3">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-500 mb-1.5" />
                  <p className="text-[11px] font-bold text-foreground mb-1">Strengths</p>
                  <p className="text-[10px] text-muted-foreground leading-snug">Excellent grasp of modern state management.</p>
                </div>
                <div className="rounded-lg border border-orange-500/25 bg-orange-500/8 p-3">
                  <AlertCircle className="w-3.5 h-3.5 text-orange-500 mb-1.5" />
                  <p className="text-[11px] font-bold text-foreground mb-1">Probe On</p>
                  <p className="text-[10px] text-muted-foreground leading-snug">Large-scale micro-frontend architecture.</p>
                </div>
              </div>

              {/* Generated timestamp */}
              <p className="text-[10px] text-muted-foreground text-right">Generated Oct 24, 2023</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
