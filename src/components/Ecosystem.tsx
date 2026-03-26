import { motion } from "motion/react";
import { Instagram, Youtube, Network, ShieldAlert, Activity } from "lucide-react";

export default function Ecosystem() {
  return (
    <section className="py-24 px-6 bg-black border-y border-[var(--color-border)] relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMCwgMjQzLCAyNTUsIDAuMSkiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)]" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-[var(--color-cyan)] font-mono text-sm mb-4 tracking-widest uppercase flex items-center justify-center gap-2">
            <Activity className="w-4 h-4 animate-pulse" />
            NETWORK_ANALYSIS
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter mb-4 glitch-hover" data-text="Ecosystem & Influence">
            Ecosystem & Influence
          </h2>
          <div className="h-1 w-24 bg-[var(--color-cyan)] mx-auto shadow-[0_0_10px_var(--color-cyan-glow)]" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-black/80 backdrop-blur-sm border border-[var(--color-border)] p-8 text-center hover:border-[var(--color-cyan)] hover:shadow-[0_0_30px_var(--color-cyan-glow)] transition-all group"
          >
            <Instagram className="w-8 h-8 mx-auto mb-4 text-[var(--color-muted)] group-hover:text-[var(--color-cyan)] transition-colors" />
            <div className="text-4xl font-mono font-bold mb-2 text-white group-hover:text-[var(--color-cyan)] transition-colors">1.3M</div>
            <div className="text-sm text-[var(--color-muted)] uppercase tracking-widest font-mono">
              Followers
            </div>
            <div className="mt-4 text-xs font-mono text-[var(--color-cyan)] bg-[var(--color-cyan)]/10 py-1 px-2 inline-block border border-[var(--color-cyan)]/30">
              [2.52% ENGAGEMENT_RATE]
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-black/80 backdrop-blur-sm border border-[var(--color-border)] p-8 text-center hover:border-[var(--color-accent)] hover:shadow-[0_0_30px_var(--color-accent-glow)] transition-all group"
          >
            <Youtube className="w-8 h-8 mx-auto mb-4 text-[var(--color-muted)] group-hover:text-[var(--color-accent)] transition-colors" />
            <div className="text-4xl font-mono font-bold mb-2 text-white group-hover:text-[var(--color-accent)] transition-colors">1.08M</div>
            <div className="text-sm text-[var(--color-muted)] uppercase tracking-widest font-mono">
              Subscribers
            </div>
            <div className="mt-4 text-xs font-mono text-[var(--color-accent)] bg-[var(--color-accent)]/10 py-1 px-2 inline-block border border-[var(--color-accent)]/30">
              [405M+ LIFETIME_VIEWS]
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-black/80 backdrop-blur-sm border border-[var(--color-border)] p-8 text-center hover:border-[var(--color-cyan)] hover:shadow-[0_0_30px_var(--color-cyan-glow)] transition-all group"
          >
            <Network className="w-8 h-8 mx-auto mb-4 text-[var(--color-muted)] group-hover:text-[var(--color-cyan)] transition-colors" />
            <div className="text-4xl font-mono font-bold mb-2 text-white group-hover:text-[var(--color-cyan)] transition-colors">50+</div>
            <div className="text-sm text-[var(--color-muted)] uppercase tracking-widest font-mono">
              Channels
            </div>
            <div className="mt-4 text-xs font-mono text-[var(--color-cyan)] bg-[var(--color-cyan)]/10 py-1 px-2 inline-block border border-[var(--color-cyan)]/30">
              [ANI_OF_SOCIAL_MEDIA]
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="border-l-2 border-[var(--color-cyan)] pl-6 bg-gradient-to-r from-[var(--color-cyan)]/5 to-transparent p-6"
          >
            <h3 className="text-2xl font-bold mb-4 uppercase tracking-tight font-display text-[var(--color-cyan)]">
              Strategic Networking
            </h3>
            <p className="text-[var(--color-muted)] leading-relaxed mb-4 font-mono text-sm">
              &gt; Cited alongside Nikhil Kamath (Funding Layer) and Tanmay Bhat
              (Brand Storytelling).<br/>
              &gt; Mayya serves as the <strong className="text-white">Production Engine</strong> of India's content infrastructure.
            </p>
            <p className="text-[var(--color-muted)] leading-relaxed font-mono text-sm">
              &gt; This collaborative ecosystem allows for unprecedented operational density. His Breakdown series is supported by Zero1, demonstrating interconnected success.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="border-l-2 border-red-500 pl-6 bg-gradient-to-r from-red-500/5 to-transparent p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <ShieldAlert className="w-6 h-6 text-red-500 animate-pulse" />
              <h3 className="text-2xl font-bold uppercase tracking-tight font-display text-red-500">
                WARNING: The Deepfake Threat
              </h3>
            </div>
            <p className="text-[var(--color-muted)] leading-relaxed mb-4 font-mono text-sm">
              &gt; As a leading creator of AI avatars, Mayya warns of the escalating threat of synthetic media and deepfakes.<br/>
              &gt; Advocates for strict ethical boundaries.
            </p>
            <div className="border border-red-500/30 bg-red-500/10 p-4 font-mono text-xs text-red-200">
              "Deepfaking oneself is acceptable as an exercise of likeness ownership, but using the identities of others poses severe risks."<br/><br/>
              [RECOMMENDATION: MANDATORY_AI_LOGOS]
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
