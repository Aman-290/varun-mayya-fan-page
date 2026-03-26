import { motion } from "motion/react";
import { Github, Twitter, Linkedin, TerminalSquare } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-[var(--color-border)] bg-black text-center relative z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMCwgMjQzLCAyNTUsIDAuMSkiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_top,white,transparent)] opacity-50" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto flex flex-col items-center relative z-10"
      >
        <div className="flex items-center gap-2 mb-6">
          <TerminalSquare className="w-6 h-6 text-[var(--color-cyan)]" />
          <h2 className="text-2xl font-display font-bold uppercase tracking-widest text-white glitch-hover" data-text="Varun Mayya">
            Varun Mayya
          </h2>
        </div>

        <p className="text-[var(--color-muted)] text-sm mb-8 max-w-xl font-mono">
          &gt; A tribute to the Architect of Synthetic Media.<br/>
          &gt; Built to showcase the entrepreneurial and technological evolution of a sovereign creator-entrepreneur.
        </p>

        <div className="flex gap-6 mb-8">
          <a
            href="#"
            className="w-10 h-10 border border-[var(--color-border)] bg-black/50 flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-cyan)] hover:border-[var(--color-cyan)] hover:shadow-[0_0_15px_var(--color-cyan-glow)] transition-all"
          >
            <Twitter className="w-5 h-5" />
          </a>
          <a
            href="#"
            className="w-10 h-10 border border-[var(--color-border)] bg-black/50 flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-cyan)] hover:border-[var(--color-cyan)] hover:shadow-[0_0_15px_var(--color-cyan-glow)] transition-all"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="#"
            className="w-10 h-10 border border-[var(--color-border)] bg-black/50 flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-cyan)] hover:border-[var(--color-cyan)] hover:shadow-[0_0_15px_var(--color-cyan-glow)] transition-all"
          >
            <Github className="w-5 h-5" />
          </a>
        </div>

        <div className="text-xs font-mono text-[var(--color-muted)] uppercase tracking-widest border-t border-[var(--color-border)] pt-8 w-full">
          [SYSTEM_OFFLINE] © {new Date().getFullYear()} Tribute Site. All rights reserved.
        </div>
      </motion.div>
    </footer>
  );
}
