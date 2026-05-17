"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { ShieldCheck, Phone, ArrowRight, Star, MapPin, Clock, CheckCircle } from "lucide-react";

function Counter({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const start = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * to));
      if (progress === 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, to]);
  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

const stats = [
  { to: 12, suffix: "+", label: "Years in Practice" },
  { to: 8500, suffix: "+", label: "Patients Helped" },
  { to: 97, suffix: "%", label: "Pain Relief Rate" },
  { to: 4, suffix: "", prefix: "", label: "Chiropractors" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-[#0a1628] overflow-hidden pt-16">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#134e4a40_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_#1e3a5f30_0%,_transparent_60%)]" />
      <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, rgba(20,184,166,0.06) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
      {/* Glow orbs */}
      <div className="absolute top-32 left-20 w-72 h-72 bg-teal-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-600/8 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 grid lg:grid-cols-2 gap-14 items-center w-full">
        {/* Left */}
        <motion.div initial={{ opacity: 0, x: -32 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease: "easeOut" as const }}>
          <div className="inline-flex items-center gap-2 bg-teal-500/15 border border-teal-500/30 text-teal-400 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            <ShieldCheck className="w-3.5 h-3.5" /> AHPRA Registered · Brisbane CBD
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-none mb-6" style={{ fontFamily: "var(--font-display)" }}>
            Move
            <span className="block bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text text-transparent">Without Pain.</span>
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg">
            Brisbane&apos;s most trusted chiropractors. We treat back pain, neck pain, sports injuries, and postural problems using evidence-based techniques — getting you back to full strength fast.
          </p>
          <div className="flex flex-wrap gap-3 mb-10">
            <a href="#contact" className="flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white px-6 py-3.5 rounded-xl font-bold transition-all shadow-xl shadow-teal-600/30 hover:-translate-y-0.5">
              Book Online <ArrowRight className="w-5 h-5" />
            </a>
            <a href="tel:0731234567" className="flex items-center gap-2 bg-white/8 hover:bg-white/12 border border-white/15 text-white px-6 py-3.5 rounded-xl font-bold transition-all">
              <Phone className="w-5 h-5 text-teal-400" /> (07) 3123 4567
            </a>
          </div>
          <div className="flex flex-wrap gap-5">
            {[
              { icon: CheckCircle, text: "Same-day appointments" },
              { icon: CheckCircle, text: "HCF, Medibank & BUPA" },
              { icon: CheckCircle, text: "WorkCover QLD" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-slate-400 text-sm">
                <Icon className="w-4 h-4 text-teal-400 flex-shrink-0" /> {text}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right */}
        <motion.div initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" as const }}
          className="hidden lg:flex flex-col gap-5">
          <div className="bg-white/6 border border-white/10 rounded-3xl p-6">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-5">Clinic Snapshot</p>
            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ to, suffix, prefix, label }) => (
                <div key={label} className="bg-white/5 rounded-2xl p-4 border border-white/8">
                  <p className="text-3xl font-black text-white mb-1" style={{ fontFamily: "var(--font-display)" }}>
                    <Counter to={to} suffix={suffix} prefix={prefix ?? ""} />
                  </p>
                  <p className="text-slate-400 text-xs font-medium">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/6 border border-white/10 rounded-2xl p-5">
              <MapPin className="w-5 h-5 text-teal-400 mb-2" />
              <p className="text-white font-bold text-sm">Level 3, 120 Edward St</p>
              <p className="text-slate-400 text-xs mt-0.5">Brisbane CBD QLD 4000</p>
            </div>
            <div className="bg-white/6 border border-white/10 rounded-2xl p-5">
              <Clock className="w-5 h-5 text-teal-400 mb-2" />
              <p className="text-white font-bold text-sm">Mon–Fri 7am–7pm</p>
              <p className="text-slate-400 text-xs mt-0.5">Saturday 8am–2pm</p>
            </div>
          </div>
          <div className="bg-white/6 border border-white/10 rounded-2xl p-5 flex items-center gap-4">
            <div className="flex -space-x-2">
              {["A","R","L","T"].map((c, i) => (
                <div key={i} className="w-9 h-9 rounded-full border-2 border-[#0a1628] bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white text-xs font-black" style={{ fontFamily: "var(--font-display)" }}>{c}</div>
              ))}
            </div>
            <div>
              <div className="flex gap-0.5 mb-0.5">{[...Array(5)].map((_,i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}</div>
              <p className="text-white font-bold text-sm">4.9 · 210+ Google reviews</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0,48 C240,72 480,16 720,40 C960,64 1200,8 1440,32 L1440,56 L0,56 Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
}
