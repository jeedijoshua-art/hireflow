import { motion, useScroll, useTransform } from "framer-motion"
import {
  CheckCircle2, XCircle, UserCheck, FileText,
  Database, ShieldCheck, PieChart, Activity, ArrowRight
} from "lucide-react"
import { Button } from "../shared/components/Button"
import { useRef } from "react"

/* ─── data ─────────────────────────────────────────────────── */

const analyzerSteps = [
  { label: "Candidate", icon: UserCheck },
  { label: "AI Interview", icon: Activity },
  { label: "Behavior Analysis", icon: PieChart },
  { label: "Score Generation", icon: Database },
  { label: "Recruiter Dashboard", icon: ShieldCheck },
]

const resumeSteps = [
  { label: "Resume Upload", icon: FileText },
  { label: "Resume Analysis", icon: Activity },
  { label: "Adaptive Interview", icon: UserCheck },
  { label: "AI Evaluation", icon: PieChart },
  { label: "PDF Report", icon: Database },
]

const comparisonRows: [string, boolean, boolean][] = [
  ["Communication Analysis", true, false],
  ["Confidence Analysis", true, false],
  ["Eye Contact Tracking", true, false],
  ["Resume Parsing", false, true],
  ["Technical Skill Validation", false, true],
  ["Dynamic Questions", false, true],
  ["Behavior Analysis", true, false],
  ["PDF Reports", true, true],
  ["Hiring Recommendations", true, true],
]

/* ─── sub-components ────────────────────────────────────────── */

function WorkflowDiagram({ steps, bg = "bg-muted/30" }: { steps: typeof analyzerSteps; bg?: string }) {
  return (
    <div className={`rounded-2xl border border-border ${bg} p-6 flex flex-col items-center gap-0 relative overflow-hidden`}>
      {/* Vertical track */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 z-0">
        <motion.div
          className="w-full bg-primary"
          initial={{ height: "0%" }}
          whileInView={{ height: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
      </div>

      {steps.map((step, i) => (
        <div key={i} className="relative z-10 w-full flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.3, duration: 0.4 }}
            className="w-full max-w-[260px] bg-background border border-border rounded-lg px-4 py-3 shadow-sm flex items-center gap-3 my-2"
          >
            <div className="w-8 h-8 rounded-md bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <step.icon className="w-4 h-4" />
            </div>
            <span className="font-semibold text-sm">{step.label}</span>
          </motion.div>
          {i < steps.length - 1 && (
            <ArrowRight className="w-3.5 h-3.5 text-muted-foreground rotate-90 my-0.5 z-10" />
          )}
        </div>
      ))}
    </div>
  )
}

/* ─── page ──────────────────────────────────────────────────── */

export function ProductsPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80])

  return (
    <div className="flex flex-col min-h-screen" ref={containerRef}>

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 px-4 md:px-8 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-muted/30 via-background to-background" />

        <div className="container mx-auto max-w-4xl text-center relative z-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-4 py-1.5 text-xs font-semibold text-muted-foreground mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Two specialized AI evaluation engines
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-6 leading-[1.08]">
            {"Choose The Right Evaluation Engine.".split(" ").map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + i * 0.07, duration: 0.45 }}
                className="inline-block mr-2 md:mr-3"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.45 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10"
          >
            HireFlow provides two specialized AI-powered evaluation systems designed for
            different hiring workflows.
          </motion.p>

          {/* Product selector visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            style={{ y: heroY }}
            className="mx-auto max-w-3xl"
          >
            <motion.div
              whileHover={{ rotateX: 3, rotateY: -3 }}
              transition={{ type: "spring", stiffness: 250, damping: 20 }}
              style={{ perspective: 1200 }}
              className="rounded-2xl border border-border bg-card shadow-2xl p-6 md:p-8 grid sm:grid-cols-2 gap-4"
            >
              {[
                { icon: UserCheck, title: "AI Interview Analyzer", sub: "Behavioral & Communication" },
                { icon: FileText, title: "Resume Intelligence", sub: "Technical & Experience" },
              ].map((card, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="bg-background border border-border rounded-xl p-5 text-left shadow-sm group cursor-pointer"
                >
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-4">
                    <card.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-sm mb-1">{card.title}</h3>
                  <p className="text-xs text-muted-foreground">{card.sub}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── AI Interview Analyzer ────────────────────────────── */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16 xl:gap-24 items-center">
            {/* Copy */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55 }}
              className="lg:w-1/2"
            >
              <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary uppercase tracking-widest mb-5">
                Behavioral Intelligence
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-5">
                AI Interview Analyzer
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                An AI-powered interview environment that evaluates candidate communication,
                confidence, posture, facial expressions, eye contact, and behavioral signals
                during live interviews.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
                {[
                  "Eye Contact Analysis", "Facial Expression Recognition",
                  "Confidence Detection", "Communication Assessment",
                  "Behavioral Scoring", "Interview Recording",
                  "Analytics Dashboard", "Recruiter Insights",
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm font-medium">{f}</span>
                  </div>
                ))}
              </div>

              <Button size="lg">Launch Analyzer</Button>
            </motion.div>

            {/* Workflow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55 }}
              className="lg:w-1/2 w-full"
            >
              <WorkflowDiagram steps={analyzerSteps} bg="bg-muted/30" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Resume Intelligence ──────────────────────────────── */}
      <section className="py-24 md:py-32 bg-muted/30 border-t border-border">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="flex flex-col lg:flex-row-reverse gap-16 xl:gap-24 items-center">
            {/* Copy */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55 }}
              className="lg:w-1/2"
            >
              <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary uppercase tracking-widest mb-5">
                Technical Intelligence
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-5">
                Resume Intelligence Interviewer
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Upload a candidate resume and automatically generate personalized interviews
                based on skills, projects, experience, and technical background.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
                {[
                  "Resume Parsing", "Project Understanding",
                  "Dynamic Question Generation", "Technical Skill Validation",
                  "Adaptive Follow-up Questions", "PDF Report Generation",
                  "Hiring Recommendation Engine",
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm font-medium">{f}</span>
                  </div>
                ))}
              </div>

              <Button size="lg">Launch Resume Intelligence</Button>
            </motion.div>

            {/* Workflow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55 }}
              className="lg:w-1/2 w-full"
            >
              <WorkflowDiagram steps={resumeSteps} bg="bg-background" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Comparison ──────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-14"
          >
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Compare</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Which Engine Fits Your Workflow?
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            className="overflow-x-auto rounded-2xl border border-border shadow-sm"
          >
            <table className="w-full text-left border-collapse min-w-[480px]">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="p-5 text-sm font-semibold text-muted-foreground w-2/5">Feature</th>
                  <th className="p-5 text-sm font-bold text-foreground w-3/10 text-center">
                    AI Interview Analyzer
                  </th>
                  <th className="p-5 text-sm font-bold text-foreground w-3/10 text-center">
                    Resume Intelligence
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map(([feature, a, r], i) => (
                  <tr
                    key={i}
                    className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                  >
                    <td className="p-5 text-sm font-medium text-foreground">{feature}</td>
                    <td className="p-5 text-center">
                      {a
                        ? <CheckCircle2 className="w-5 h-5 text-primary mx-auto" />
                        : <XCircle className="w-5 h-5 text-muted-foreground/40 mx-auto" />}
                    </td>
                    <td className="p-5 text-center">
                      {r
                        ? <CheckCircle2 className="w-5 h-5 text-primary mx-auto" />
                        : <XCircle className="w-5 h-5 text-muted-foreground/40 mx-auto" />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* ── Platform Integration ────────────────────────────── */}
      <section className="py-24 md:py-32 bg-muted/30 border-t border-border">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="mb-16"
          >
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Ecosystem</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              One Platform. Unified Insights.
            </h2>
            <p className="text-lg text-muted-foreground">
              Both products feed data seamlessly into the same recruiter ecosystem.
            </p>
          </motion.div>

          {/* Architecture flow */}
          <div className="flex flex-col items-center gap-0">
            {/* Source nodes */}
            <div className="flex w-full justify-center gap-6 mb-0">
              {[
                { label: "Behavioral AI", sub: "Interview Analyzer" },
                { label: "Resume Intelligence", sub: "Adaptive Interviewer" },
              ].map((node, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.45 }}
                  whileHover={{ y: -4 }}
                  className="flex-1 max-w-[180px] bg-background border border-border rounded-xl p-4 shadow-sm text-center"
                >
                  <p className="font-bold text-sm mb-0.5">{node.label}</p>
                  <p className="text-[11px] text-muted-foreground">{node.sub}</p>
                </motion.div>
              ))}
            </div>

            {/* Converging lines SVG */}
            <svg
              viewBox="0 0 300 80"
              className="w-full max-w-sm h-20 text-border"
              preserveAspectRatio="none"
            >
              <motion.path
                d="M 75 0 C 75 40, 150 40, 150 80"
                fill="none" stroke="currentColor" strokeWidth="1.5"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }}
              />
              <motion.path
                d="M 225 0 C 225 40, 150 40, 150 80"
                fill="none" stroke="currentColor" strokeWidth="1.5"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4 }}
              />
            </svg>

            {/* Dashboard node */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.45 }}
              className="w-full max-w-[240px] bg-foreground text-background rounded-xl px-6 py-4 shadow-lg text-center mb-0"
            >
              <p className="font-bold text-sm">Unified Recruiter Dashboard</p>
            </motion.div>

            {/* Down line */}
            <svg viewBox="0 0 2 48" className="w-px h-12 text-border">
              <motion.line
                x1="1" y1="0" x2="1" y2="48"
                stroke="currentColor" strokeWidth="1.5"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.9 }}
              />
            </svg>

            {/* Decision node */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1, duration: 0.4 }}
              className="w-full max-w-[200px] bg-background border-2 border-primary rounded-xl px-6 py-4 shadow-sm text-center"
            >
              <p className="font-bold text-sm text-primary">Hiring Decisions</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-foreground text-background">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
              Start Evaluating Candidates Smarter.
            </h2>
            <p className="text-lg text-background/70 mb-12 max-w-xl mx-auto">
              Choose the evaluation engine that fits your hiring process and get started in minutes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="w-full sm:w-auto justify-center bg-background text-foreground hover:bg-background/90 shadow-xl"
              >
                Launch Analyzer
              </Button>
              <Button
                size="lg"
                variant="outline"
                showArrow={false}
                className="w-full sm:w-auto justify-center border-background/25 text-background hover:bg-background/10"
              >
                Launch Resume Intelligence
              </Button>
              <Button
                href="#demo"
                size="lg"
                variant="ghost"
                showArrow={false}
                className="w-full sm:w-auto justify-center text-background hover:bg-background/10"
              >
                Book Demo
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
