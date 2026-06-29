import { motion } from "framer-motion"

interface AnimatedBackgroundProps {
  opacity?: number
}

export function AnimatedBackground({ opacity = 0.5 }: AnimatedBackgroundProps) {
  return (
    <div 
      className="absolute inset-0 overflow-hidden pointer-events-none bg-zinc-950"
      style={{ opacity }}
    >
      {/* Base radial gradient layer (Teal/Cyan mesh) */}
      <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_center,rgba(13,148,136,0.05)_0%,rgba(9,9,11,1)_70%)] z-10 pointer-events-none" />
      
      {/* Soft Teal Glow */}
      <motion.div
        className="absolute w-[45vw] h-[45vw] rounded-full bg-teal-600/10 blur-[120px]"
        animate={{
          x: ["0%", "10%", "-5%", "0%"],
          y: ["0%", "-5%", "10%", "0%"],
          scale: [1, 1.05, 0.95, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{ top: "0%", left: "10%" }}
      />

      {/* Cyan Light Sweep */}
      <motion.div
        className="absolute w-[50vw] h-[50vw] rounded-full bg-cyan-500/5 blur-[140px]"
        animate={{
          x: ["0%", "-10%", "5%", "0%"],
          y: ["0%", "10%", "-10%", "0%"],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{ bottom: "-10%", right: "0%" }}
      />
      
      {/* Deep Violet for Analytics depth */}
      <motion.div
        className="absolute w-[40vw] h-[40vw] rounded-full bg-violet-500/5 blur-[120px]"
        animate={{
          x: ["0%", "5%", "-5%", "0%"],
          y: ["0%", "-5%", "5%", "0%"],
          scale: [1, 0.95, 1.05, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{ top: "30%", left: "30%" }}
      />

      {/* Subtle Particles Array */}
      <div className="absolute inset-0 z-20 opacity-30">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-teal-400/20 blur-[1px]"
            initial={{
              x: `${Math.random() * 100}vw`,
              y: `${Math.random() * 100}vh`,
              opacity: Math.random() * 0.3 + 0.1
            }}
            animate={{
              y: [`${Math.random() * 100}vh`, `${Math.random() * 100 - 15}vh`],
              opacity: [0.1, 0.4, 0.1]
            }}
            transition={{
              duration: Math.random() * 20 + 20,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>
      
      {/* Noise overlay for premium texture */}
      <div className="absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJuIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMC43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNuKSIvPjwvc3ZnPg==')] mix-blend-overlay z-30 pointer-events-none" />
    </div>
  )
}
