import { motion } from "motion/react";
import { Cpu, Mic, Video, Share2, Users, Server } from "lucide-react";

export default function Aeos() {
  const pipeline = [
    {
      title: "Audio Modeling",
      desc: "High-fidelity audio model of Mayya's voice via ElevenLabs, fine-tuned on years of YouTube footage.",
      icon: Mic,
    },
    {
      title: "Video Synthesis",
      desc: "HeyGen and custom-trained LoRA models on Wan 2.2 AI architecture to sync digital avatars.",
      icon: Video,
    },
    {
      title: "Distributed Editing",
      desc: "Content chunking via VideoVault—a 'GitHub for video' managing massive files with version control.",
      icon: Users,
    },
    {
      title: "Content Atomization",
      desc: "Systematically breaking down long-form video into 50+ pieces of atomized content for max reach.",
      icon: Share2,
    },
  ];

  return (
    <section className="py-24 px-6 bg-black relative overflow-hidden border-y border-[var(--color-border)]">
      <div className="absolute inset-0 z-0 opacity-10" style={{
        backgroundImage: `radial-gradient(var(--color-cyan) 1px, transparent 1px)`,
        backgroundSize: '20px 20px'
      }} />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-[var(--color-cyan)] font-mono text-sm mb-2 tracking-widest uppercase flex items-center gap-2">
              <Server className="w-4 h-4" />
              MAINFRAME // AEOS
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter mb-6 glitch-hover" data-text="The Production Engine">
              The Production Engine
            </h2>
            <p className="text-lg text-[var(--color-muted)] mb-8 leading-relaxed font-mono text-sm">
              &gt; A bootstrapped media-tech company operating on a "YouTube as a Service" (YAAS) model.<br/>
              &gt; Synthesizing human creativity with generative AI at an industrial scale.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="border border-[var(--color-border)] p-4 bg-black/50 hover:border-[var(--color-cyan)] transition-colors group">
                <div className="text-3xl font-mono font-bold text-[var(--color-cyan)] mb-1 group-hover:animate-pulse">400M+</div>
                <div className="text-[10px] text-[var(--color-muted)] uppercase tracking-widest font-mono">Monthly Views</div>
              </div>
              <div className="border border-[var(--color-border)] p-4 bg-black/50 hover:border-[var(--color-cyan)] transition-colors group">
                <div className="text-3xl font-mono font-bold text-[var(--color-cyan)] mb-1 group-hover:animate-pulse">~500</div>
                <div className="text-[10px] text-[var(--color-muted)] uppercase tracking-widest font-mono">Active Units (Emp)</div>
              </div>
              <div className="border border-[var(--color-border)] p-4 bg-black/50 hover:border-[var(--color-cyan)] transition-colors group">
                <div className="text-3xl font-mono font-bold text-[var(--color-cyan)] mb-1 group-hover:animate-pulse">1B+</div>
                <div className="text-[10px] text-[var(--color-muted)] uppercase tracking-widest font-mono">Peak Bandwidth</div>
              </div>
              <div className="border border-[var(--color-border)] p-4 bg-black/50 hover:border-[var(--color-cyan)] transition-colors group">
                <div className="text-3xl font-mono font-bold text-[var(--color-cyan)] mb-1 group-hover:animate-pulse">1,000+</div>
                <div className="text-[10px] text-[var(--color-muted)] uppercase tracking-widest font-mono">Outputs / Month</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-[var(--color-cyan-glow)] blur-[100px] rounded-full" />
            
            <div className="relative border border-[var(--color-cyan)] bg-black/80 backdrop-blur-md p-8 shadow-[0_0_30px_var(--color-cyan-glow)]">
              <div className="flex items-center gap-3 mb-8 pb-6 border-b border-[var(--color-border)]">
                <Cpu className="w-6 h-6 text-[var(--color-cyan)] animate-pulse" />
                <h3 className="text-2xl font-bold font-mono text-[var(--color-cyan)]">AI_PIPELINE.exe</h3>
              </div>

              <div className="space-y-6">
                {pipeline.map((step, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="mt-1 w-10 h-10 shrink-0 bg-black border border-[var(--color-border)] flex items-center justify-center group-hover:border-[var(--color-cyan)] group-hover:bg-[var(--color-cyan-glow)] transition-all">
                      <step.icon className="w-4 h-4 text-[var(--color-muted)] group-hover:text-[var(--color-cyan)] transition-colors" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-1 font-mono text-white group-hover:text-[var(--color-cyan)] transition-colors">[{step.title}]</h4>
                      <p className="text-xs font-mono text-[var(--color-muted)] leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
