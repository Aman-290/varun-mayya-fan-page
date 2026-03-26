import { motion } from "motion/react";
import { Terminal, Briefcase, Code2, Users, Rocket } from "lucide-react";

const events = [
  {
    year: "2004",
    title: "The Genesis",
    description: "Acquired a Compaq Presario at age 11. Spent 10+ hours a day building video games on raycaster engines and Realityfactory.",
    icon: Terminal,
    xp: "+500 XP",
  },
  {
    year: "2011-2015",
    title: "MIT Manipal & Sizer Studios",
    description: "Bypassed rote-learning for practical building. Founded Sizer Studios (SIZR), generating 30 lakhs in revenue.",
    icon: Code2,
    xp: "+1200 XP",
  },
  {
    year: "2014",
    title: "JobSpire",
    description: "Co-founded a visual recruitment platform. Raised $262,000 at age 20. Served 4 million requests before acquisition in 2017.",
    icon: Briefcase,
    xp: "+5000 XP",
  },
  {
    year: "2017-2023",
    title: "Avalon Labs & Scenes",
    description: "Experimented with AR, AI, and blockchain. Built Avalon Meta (Scenes), a community platform acquired by Unacademy.",
    icon: Users,
    xp: "+8500 XP",
  },
  {
    year: "2024+",
    title: "Aeos & AevyTV",
    description: "Bootstrapped a media-tech empire generating 400M+ monthly views using proprietary AI workflows and training 3,000+ editors.",
    icon: Rocket,
    xp: "+15000 XP",
  },
];

export default function Timeline() {
  return (
    <section className="py-24 px-6 max-w-5xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="text-[var(--color-cyan)] font-mono text-sm mb-2 tracking-widest uppercase flex items-center gap-2">
          <Terminal className="w-4 h-4" />
          Quest Log // Memory Fragments
        </div>
        <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter mb-4 glitch-hover" data-text="The Evolution">
          The Evolution
        </h2>
        <div className="h-1 w-24 bg-[var(--color-cyan)]" />
      </motion.div>

      <div className="relative border-l-2 border-[var(--color-border)] ml-6 md:ml-12">
        {events.map((event, index) => (
          <motion.div
            key={event.year}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="mb-12 ml-10 relative group"
          >
            <div className="absolute -left-[58px] top-1 w-10 h-10 bg-black border-2 border-[var(--color-border)] flex items-center justify-center group-hover:border-[var(--color-cyan)] group-hover:shadow-[0_0_15px_var(--color-cyan-glow)] transition-all z-10">
              <event.icon className="w-4 h-4 text-[var(--color-muted)] group-hover:text-[var(--color-cyan)] transition-colors" />
            </div>
            
            <div className="bg-black/40 backdrop-blur-sm border border-[var(--color-border)] p-6 hover:border-[var(--color-cyan)] hover:bg-[var(--color-cyan-glow)] transition-all relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-[var(--color-accent)] text-black text-[10px] font-mono px-2 py-1 font-bold">
                {event.xp}
              </div>
              <span className="text-xs font-mono text-[var(--color-cyan)] mb-2 block">
                &gt; LOG_DATE: {event.year}
              </span>
              <h3 className="text-2xl font-bold mb-3 font-display uppercase tracking-tight">{event.title}</h3>
              <p className="text-[var(--color-muted)] leading-relaxed font-mono text-sm group-hover:text-white transition-colors">
                {event.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
