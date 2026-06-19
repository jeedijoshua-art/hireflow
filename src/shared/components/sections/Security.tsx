import { motion } from "framer-motion"
import { ShieldCheck, Lock, Server, BadgeCheck } from "lucide-react"

const items = [
  {
    icon: Lock,
    title: "End-to-End Encryption",
    desc: "All interview data, video recordings, and insights are AES-256 encrypted at rest and in transit.",
  },
  {
    icon: ShieldCheck,
    title: "GDPR & SOC2 Compliant",
    desc: "Built to meet strict regulatory requirements for global enterprise and government organizations.",
  },
  {
    icon: Server,
    title: "Configurable Data Retention",
    desc: "Customizable policies automatically delete PII and recordings after your specified timeframe.",
  },
]

const badges = ["SOC 2 Type II", "GDPR", "ISO 27001", "CCPA"]

export function Security() {
  return (
    <section id="security" className="py-24 md:py-32 bg-background border-t border-border">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Security</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Secure & Compliant by Design
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Your candidate data is protected with the highest enterprise standards of security and privacy.
          </p>

          {/* Compliance badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            {badges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-4 py-1.5 text-xs font-semibold text-muted-foreground"
              >
                <BadgeCheck className="w-3.5 h-3.5 text-primary" />
                {badge}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, boxShadow: "0 16px 40px -8px rgba(0,0,0,0.1)" }}
              className="bg-muted/30 border border-border rounded-2xl p-8 text-center flex flex-col items-center transition-shadow duration-300"
            >
              <div className="w-14 h-14 bg-background rounded-xl border border-border shadow-sm flex items-center justify-center mb-5">
                <item.icon className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="font-bold text-lg mb-3">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
