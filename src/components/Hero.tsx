import { motion } from "motion/react";
import { ArrowDown, Code, Cpu, Globe, TerminalSquare } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
      {/* Background grid */}
      <div className="absolute inset-0 z-0 opacity-20" style={{
        backgroundImage: `linear-gradient(var(--color-cyan) 1px, transparent 1px), linear-gradient(90deg, var(--color-cyan) 1px, transparent 1px)`,
        backgroundSize: '50px 50px',
        transform: 'perspective(500px) rotateX(60deg) translateY(-100px) translateZ(-200px)',
        transformOrigin: 'top center'
      }} />

      <div className="z-10 max-w-5xl w-full flex flex-col items-center text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-none border border-[var(--color-cyan)] bg-[var(--color-cyan-glow)] text-xs font-mono text-[var(--color-cyan)] uppercase tracking-widest"
        >
          <TerminalSquare className="w-4 h-4" />
          SYSTEM INITIALIZED // 2026
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl lg:text-[10rem] font-display font-bold leading-[0.85] tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500 mb-6 relative group cursor-crosshair"
        >
          <span className="absolute inset-0 text-[var(--color-cyan)] opacity-0 group-hover:opacity-100 group-hover:translate-x-2 group-hover:-translate-y-1 transition-all duration-75 mix-blend-screen pointer-events-none">Varun <br/> Mayya</span>
          <span className="absolute inset-0 text-[var(--color-accent)] opacity-0 group-hover:opacity-100 group-hover:-translate-x-2 group-hover:translate-y-1 transition-all duration-75 mix-blend-screen pointer-events-none">Varun <br/> Mayya</span>
          Varun <br /> Mayya
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-[var(--color-cyan)] max-w-2xl font-mono tracking-tight mb-12 glitch-hover"
          data-text="> THE_ARCHITECT_OF_SYNTHETIC_MEDIA"
        >
          &gt; THE_ARCHITECT_OF_SYNTHETIC_MEDIA <br className="hidden md:block" />
          <span className="text-[var(--color-muted)] text-sm mt-2 block">From teenage coder to media infrastructure pioneer.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <div className="flex items-center gap-2 px-4 py-2 bg-black/50 border border-[var(--color-border)] hover:border-[var(--color-cyan)] hover:bg-[var(--color-cyan-glow)] transition-all cursor-pointer group">
            <Code className="w-4 h-4 text-[var(--color-accent)] group-hover:text-[var(--color-cyan)]" />
            <span className="text-sm font-mono group-hover:text-white">LVL 13+ Tech</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-black/50 border border-[var(--color-border)] hover:border-[var(--color-cyan)] hover:bg-[var(--color-cyan-glow)] transition-all cursor-pointer group">
            <Cpu className="w-4 h-4 text-[var(--color-accent)] group-hover:text-[var(--color-cyan)]" />
            <span className="text-sm font-mono group-hover:text-white">AI Industrialization</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-black/50 border border-[var(--color-border)] hover:border-[var(--color-cyan)] hover:bg-[var(--color-cyan-glow)] transition-all cursor-pointer group">
            <Globe className="w-4 h-4 text-[var(--color-accent)] group-hover:text-[var(--color-cyan)]" />
            <span className="text-sm font-mono group-hover:text-white">1B+ Peak Views</span>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono text-[var(--color-cyan)] animate-pulse">SCROLL TO DECRYPT</span>
        <ArrowDown className="w-6 h-6 text-[var(--color-cyan)] animate-bounce" />
      </motion.div>
    </section>
  );
}
