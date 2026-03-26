/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { useState, useEffect } from "react";
import Hero from "./components/Hero";
import Timeline from "./components/Timeline";
import Aeos from "./components/Aeos";
import Aevy from "./components/Aevy";
import Ecosystem from "./components/Ecosystem";
import Philosophy from "./components/Philosophy";
import Footer from "./components/Footer";

export default function App() {
  const { scrollYProgress } = useScroll();
  const syncLevel = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const [sync, setSync] = useState(0);

  useEffect(() => {
    return syncLevel.on("change", (v) => setSync(Math.round(v)));
  }, [syncLevel]);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] selection:bg-[var(--color-cyan)] selection:text-black relative">
      {/* Gamified HUD */}
      <div className="fixed top-4 left-4 z-50 font-mono text-xs text-[var(--color-cyan)] opacity-80 flex flex-col gap-1 pointer-events-none">
        <div className="flex items-center gap-2"><span className="w-2 h-2 bg-[var(--color-cyan)] animate-pulse" /> SYS.OP // GUEST</div>
        <div>TARGET // V.MAYYA</div>
        <div>CLASS // ARCHITECT</div>
      </div>
      
      <div className="fixed top-4 right-4 z-50 font-mono text-xs text-[var(--color-cyan)] opacity-80 text-right flex flex-col gap-1 pointer-events-none">
        <div>SYNC_LEVEL // {sync}%</div>
        <div>UPLINK // STABLE</div>
        <div>XP_MULTIPLIER // 1.5x</div>
      </div>

      <div className="fixed bottom-4 left-4 z-50 font-mono text-xs text-[var(--color-muted)] opacity-60 pointer-events-none">
        [COORD: 12.9716° N, 77.5946° E]
      </div>

      {/* CRT & Scanlines Overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 scanlines opacity-30 mix-blend-overlay" />
      <div className="pointer-events-none fixed inset-0 z-50 shadow-[inset_0_0_150px_rgba(0,0,0,0.9)]" />

      <main className="relative z-10">
        <Hero />
        <Timeline />
        <Aeos />
        <Aevy />
        <Ecosystem />
        <Philosophy />
        <Footer />
      </main>
    </div>
  );
}
