"use client";
import { motion } from "framer-motion";
import { ClipboardList, ScanLine, Zap, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Comprehensive Assessment",
    desc: "Your first visit includes a thorough health history, postural analysis, range of motion testing, and orthopaedic and neurological exams to pinpoint the exact cause of your pain.",
    color: "text-teal-600",
    bg: "bg-teal-600",
  },
  {
    icon: ScanLine,
    step: "02",
    title: "Diagnosis & Report",
    desc: "We explain your findings in plain English — no jargon. You will understand exactly what is wrong, why it is happening, and how long it will realistically take to fix.",
    color: "text-blue-600",
    bg: "bg-blue-600",
  },
  {
    icon: Zap,
    step: "03",
    title: "Treatment & Adjustments",
    desc: "Evidence-based hands-on treatment tailored to your condition and comfort level. Most patients notice improvement from their very first adjustment.",
    color: "text-violet-600",
    bg: "bg-violet-600",
  },
  {
    icon: TrendingUp,
    step: "04",
    title: "Rehab & Long-Term Health",
    desc: "We do not just treat symptoms — we address root causes with corrective exercises and lifestyle strategies so your results are lasting, not temporary.",
    color: "text-amber-600",
    bg: "bg-amber-600",
  },
];

export default function Process() {
  return (
    <section className="py-24 bg-[#0a1628] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#134e4a20_0%,_transparent_70%)]" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-teal-500/15 border border-teal-500/30 text-teal-400 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">How It Works</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>Your Path to Pain-Free</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">A structured, transparent process from first appointment to long-term wellness.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ icon: Icon, step, title, desc, color, bg }, i) => (
            <motion.div key={step} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" as const }}
              className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/8 transition-colors">
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className={`text-3xl font-black ${color} opacity-30`} style={{ fontFamily: "var(--font-display)" }}>{step}</span>
              </div>
              <h3 className="text-white font-bold text-base mb-2" style={{ fontFamily: "var(--font-display)" }}>{title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
