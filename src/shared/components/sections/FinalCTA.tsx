import { motion } from "framer-motion"
import { Button } from "../Button"

export function FinalCTA() {
  const headline = "Ready to transform"
  const highlight = "your hiring?"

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
    <section className="relative py-40 md:py-56 bg-black text-white overflow-hidden border-t border-white/10">
      
      {/* Background Layers */}
      <div className="absolute inset-0 pointer-events-none">
        
        {/* Soft Mesh Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(13,148,136,0.15)_0%,rgba(9,9,11,1)_70%)]" />
        
        {/* Cyan Radial Light behind content */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[1000px] bg-cyan-500/5 blur-[150px] rounded-full" />
        
        {/* Teal Glow at the bottom */}
        <motion.div 
          className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-[60vw] h-[40vw] max-w-[800px] bg-teal-600/15 blur-[120px] rounded-full"
          animate={{
            scale: [1, 1.1, 0.9, 1],
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Floating Blurred Orbs */}
        <motion.div
          className="absolute w-[30vw] h-[30vw] rounded-full bg-teal-500/10 blur-[100px]"
          animate={{ x: ["0%", "15%", "-5%", "0%"], y: ["0%", "-10%", "10%", "0%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ top: "10%", left: "10%" }}
        />
        <motion.div
          className="absolute w-[40vw] h-[40vw] rounded-full bg-cyan-500/10 blur-[120px]"
          animate={{ x: ["0%", "-15%", "5%", "0%"], y: ["0%", "15%", "-10%", "0%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          style={{ bottom: "10%", right: "10%" }}
        />

        {/* Subtle Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] mix-blend-overlay" />

        {/* Animated Particles */}
        <div className="absolute inset-0 opacity-40">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-teal-400/30 blur-[1px]"
              initial={{
                x: `${Math.random() * 100}vw`,
                y: `${Math.random() * 100}vh`,
                opacity: Math.random() * 0.5 + 0.2
              }}
              animate={{
                y: [`${Math.random() * 100}vh`, `${Math.random() * 100 - 20}vh`],
                opacity: [0.2, 0.8, 0.2]
              }}
              transition={{
                duration: Math.random() * 15 + 15,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-8 max-w-4xl text-center">
        
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/80 mb-10 backdrop-blur-md shadow-lg"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
          Join the future of hiring
        </motion.div>

        {/* Heading */}
        <motion.h2 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1] text-white"
        >
          <span className="inline-block mr-3">
            {headline.split(" ").map((word, i) => (
              <motion.span key={i} variants={wordVariants} className="inline-block mr-3 md:mr-4 last:mr-0">
                {word}
              </motion.span>
            ))}
          </span>
          <br className="hidden md:block" />
          <span className="inline-block">
            {highlight.split(" ").map((word, i) => (
              <motion.span 
                key={i} 
                variants={wordVariants} 
                className={`inline-block mr-3 md:mr-4 last:mr-0 ${word.includes("hiring") ? "text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400" : ""}`}
              >
                {word}
              </motion.span>
            ))}
          </span>
        </motion.h2>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-lg md:text-xl text-white/60 mb-14 max-w-2xl mx-auto leading-relaxed font-medium"
        >
          Join leading companies using HireFlow to make faster, more objective hiring decisions grounded in deep AI insights.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.5, type: "spring", stiffness: 300, damping: 20 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            to="/products"
            size="lg"
            variant="premium"
            className="w-full sm:w-auto min-w-[200px]"
          >
            Launch Products
          </Button>
          <Button
            href="#how-it-works"
            size="lg"
            showArrow={false}
            className="w-full sm:w-auto min-w-[180px] bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 backdrop-blur-md shadow-lg"
          >
            Explore Platform
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
