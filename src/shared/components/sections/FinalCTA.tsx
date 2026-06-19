import { motion } from "framer-motion"
import { Button } from "../Button"

export function FinalCTA() {
  return (
    <section className="py-24 md:py-32 bg-foreground text-background">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
            Ready to transform your hiring?
          </h2>
          <p className="text-lg md:text-xl text-background/70 mb-12 max-w-2xl mx-auto leading-relaxed">
            Join leading companies using HireFlow to make faster, more objective hiring decisions grounded in deep AI insights.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              to="/products"
              size="lg"
              className="w-full sm:w-auto justify-center bg-background text-foreground hover:bg-background/90 shadow-xl"
            >
              Launch Products
            </Button>
            <Button
              href="#demo"
              variant="outline"
              size="lg"
              showArrow={false}
              className="w-full sm:w-auto justify-center border-background/25 text-background hover:bg-background/10"
            >
              Book Demo
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
