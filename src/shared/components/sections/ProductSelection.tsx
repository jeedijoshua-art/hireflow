import { motion } from "framer-motion"
import { CheckCircle2, UserCheck, FileText } from "lucide-react"
import { Button } from "../Button"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
}

const products = [
  {
    icon: UserCheck,
    title: "AI Interview Analyzer",
    badge: null,
    subtitle: "Behavioral Intelligence",
    features: [
      "Eye Contact Analysis",
      "Confidence Detection",
      "Body Language Tracking",
      "Speech Assessment",
      "Communication Insights",
    ],
    cta: "Launch Analyzer",
  },
  {
    icon: FileText,
    title: "Resume Intelligence Interviewer",
    badge: "Most Popular",
    subtitle: "Technical Intelligence",
    features: [
      "Resume Parsing",
      "Project Analysis",
      "Dynamic Questions",
      "Skill Validation",
      "PDF Reports",
    ],
    cta: "Launch Resume Intelligence",
  },
]

export function ProductSelection() {
  return (
    <section id="products" className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Platform</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Choose Your Evaluation Method
          </h2>
          <p className="text-lg text-muted-foreground">
            Select the right AI product for your hiring workflow.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
        >
          {products.map((product, idx) => (
              <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02, boxShadow: "0 30px 60px -15px rgba(13,148,136,0.15)" }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="flex flex-col bg-card rounded-2xl border border-border shadow-sm overflow-hidden group transition-colors duration-300 hover:border-teal-500/30"
            >
              {/* Card body */}
              <div className="p-8 md:p-10 flex-1 relative overflow-hidden">
                {/* Glow */}
                <div className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/15 transition-all duration-700 ease-out" />

                {/* Top row: icon + badge */}
                <div className="flex items-start justify-between mb-6 relative z-10">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                    <product.icon className="w-6 h-6" />
                  </div>
                  {product.badge && (
                    <span className="inline-flex items-center rounded-full bg-foreground text-background px-3 py-1 text-xs font-semibold">
                      {product.badge}
                    </span>
                  )}
                </div>

                <div className="relative z-10">
                  <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">
                    {product.subtitle}
                  </p>
                  <h3 className="text-2xl font-bold mb-6 tracking-tight">{product.title}</h3>

                  <ul className="space-y-3">
                    {product.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.06 }}
                        className="flex items-center gap-3"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                        <span className="text-sm font-medium text-foreground">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card footer */}
              <div className="px-8 md:px-10 pb-8 md:pb-10 pt-0">
                <Button className="w-full justify-center">
                  {product.cta}
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
