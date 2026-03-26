import { motion } from "motion/react";
import { BookOpen, GraduationCap, Users2, Terminal } from "lucide-react";

export default function Aevy() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto relative z-10">
      <div className="text-[var(--color-cyan)] font-mono text-sm mb-6 tracking-widest uppercase flex items-center gap-2 justify-center">
        <Terminal className="w-4 h-4" />
        TRAINING_SIMULATION // AEVY_TV
      </div>
      <div className="grid lg:grid-cols-2 gap-8">
        
        {/* Pyjama Profit */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-[var(--color-border)] bg-black/50 p-8 hover:border-[var(--color-accent)] hover:shadow-[0_0_20px_var(--color-accent-glow)] transition-all relative overflow-hidden group"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-[var(--color-accent)] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
          <div className="mb-6 inline-flex items-center justify-center w-12 h-12 bg-black border border-[var(--color-accent)]">
            <BookOpen className="w-5 h-5 text-[var(--color-accent)]" />
          </div>
          <h3 className="text-3xl font-display font-bold mb-4 uppercase tracking-tight">
            The Pyjama Economy
          </h3>
          <p className="text-[var(--color-muted)] mb-6 leading-relaxed font-mono text-sm">
            &gt; Co-authored the Amazon bestseller <em>Pyjama Profit</em>.<br/>
            &gt; Thesis: Traditional full-time employment is being superseded by a global freelance economy.
          </p>
          <ul className="space-y-3 text-xs font-mono text-[var(--color-muted)]">
            <li className="flex items-center gap-2">
              <span className="text-[var(--color-accent)]">[*]</span>
              Identify "superpowers"
            </li>
            <li className="flex items-center gap-2">
              <span className="text-[var(--color-accent)]">[*]</span>
              Communicate value globally
            </li>
            <li className="flex items-center gap-2">
              <span className="text-[var(--color-accent)]">[*]</span>
              Navigate remote logistics
            </li>
          </ul>
        </motion.div>

        {/* AevyTV */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="border border-[var(--color-border)] bg-black/50 p-8 hover:border-[var(--color-cyan)] hover:shadow-[0_0_20px_var(--color-cyan-glow)] transition-all relative overflow-hidden group"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-[var(--color-cyan)] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
          <div className="mb-6 inline-flex items-center justify-center w-12 h-12 bg-black border border-[var(--color-cyan)]">
            <GraduationCap className="w-5 h-5 text-[var(--color-cyan)]" />
          </div>
          <h3 className="text-3xl font-display font-bold mb-4 uppercase tracking-tight">
            AevyTV Video School
          </h3>
          <p className="text-[var(--color-muted)] mb-6 leading-relaxed font-mono text-sm">
            &gt; Manufacturing the next generation of digital labor.<br/>
            &gt; A vocational training ground for video editors, scriptwriters, and storytellers.
          </p>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-black border border-[var(--color-border)] p-4 group-hover:border-[var(--color-cyan)] transition-colors">
              <div className="text-2xl font-mono font-bold text-[var(--color-cyan)] mb-1">3,000+</div>
              <div className="text-[10px] text-[var(--color-muted)] uppercase tracking-widest font-mono">Editors Trained</div>
            </div>
            <div className="bg-black border border-[var(--color-border)] p-4 group-hover:border-[var(--color-cyan)] transition-colors">
              <div className="text-2xl font-mono font-bold text-[var(--color-cyan)] mb-1">8 Cr</div>
              <div className="text-[10px] text-[var(--color-muted)] uppercase tracking-widest font-mono">Annual GDI (INR)</div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-[var(--color-muted)] bg-black/50 p-3 border border-[var(--color-border)]">
            <Users2 className="w-4 h-4 text-[var(--color-cyan)]" />
            <span>MENTORS: V.MAYYA, A.MAYYA, P.OCUS, MARTIN, SHIRSH</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
