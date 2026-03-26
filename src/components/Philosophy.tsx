import { motion } from "motion/react";
import { Brain, Target, Workflow, Zap, Database } from "lucide-react";

export default function Philosophy() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <div className="text-[var(--color-cyan)] font-mono text-sm mb-4 tracking-widest uppercase flex items-center justify-center gap-2">
          <Database className="w-4 h-4" />
          CORE_DIRECTIVES
        </div>
        <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter mb-4 glitch-hover" data-text="Philosophical Shifts">
          Philosophical Shifts
        </h2>
        <div className="h-1 w-24 bg-[var(--color-cyan)] mx-auto shadow-[0_0_10px_var(--color-cyan-glow)]" />
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="flex gap-4 group">
            <div className="mt-1 w-12 h-12 shrink-0 bg-black border border-[var(--color-border)] flex items-center justify-center group-hover:border-[var(--color-cyan)] group-hover:bg-[var(--color-cyan)]/10 transition-colors">
              <Brain className="w-5 h-5 text-[var(--color-muted)] group-hover:text-[var(--color-cyan)] transition-colors" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2 font-display uppercase tracking-tight group-hover:text-[var(--color-cyan)] transition-colors">
                Technology to Problem-First
              </h3>
              <p className="text-[var(--color-muted)] leading-relaxed font-mono text-sm">
                &gt; Transitioned from a "technology-first lens" in his 20s to a "problem-statement focus" in his 30s.<br/>
                &gt; The core issue dictates the solution, whether technological, manual, or business-model based.
              </p>
            </div>
          </div>

          <div className="flex gap-4 group">
            <div className="mt-1 w-12 h-12 shrink-0 bg-black border border-[var(--color-border)] flex items-center justify-center group-hover:border-[var(--color-accent)] group-hover:bg-[var(--color-accent)]/10 transition-colors">
              <Target className="w-5 h-5 text-[var(--color-muted)] group-hover:text-[var(--color-accent)] transition-colors" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2 font-display uppercase tracking-tight group-hover:text-[var(--color-accent)] transition-colors">
                Whiteboard Sessions
              </h3>
              <p className="text-[var(--color-muted)] leading-relaxed font-mono text-sm">
                &gt; Brutal self-assessments mapping strengths and weaknesses.<br/>
                &gt; He no longer seeks external validation or fame, preferring the internal motivation of a profitable, bootstrapped enterprise.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="border border-[var(--color-cyan)] bg-black/80 backdrop-blur-md p-8 relative overflow-hidden group shadow-[0_0_30px_var(--color-cyan-glow)]"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-cyan-glow)] blur-[100px] rounded-full group-hover:scale-150 transition-transform duration-700 opacity-50" />

          <Zap className="w-8 h-8 text-[var(--color-cyan)] mb-6 animate-pulse relative z-10" />
          <h3 className="text-3xl font-display font-bold mb-4 uppercase tracking-tight relative z-10 text-white">
            The Synthesis of Human & Machine
          </h3>
          <p className="text-[var(--color-muted)] leading-relaxed mb-6 font-mono text-sm relative z-10">
            &gt; Mayya’s journey provides a blueprint for the future of entrepreneurship in the age of intelligence.<br/>
            &gt; The "unfair advantage" in the modern economy is the ability to industrialize creativity.
          </p>
          <div className="border border-[var(--color-cyan)]/30 bg-[var(--color-cyan)]/5 p-4 relative z-10">
            <p className="text-[var(--color-cyan)] leading-relaxed font-mono text-xs">
              [STATUS: EXPERIMENTALIST-IN-CHIEF]<br/>
              Ensuring he remains at the forefront of defining how humans and machines collaborate to produce the world’s most influential digital narratives.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
