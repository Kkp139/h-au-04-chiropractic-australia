"use client";
import { motion } from "framer-motion";

const conditions = [
  { name: "Sciatica", color: "bg-teal-50 text-teal-700 border-teal-200" },
  { name: "Herniated Disc", color: "bg-blue-50 text-blue-700 border-blue-200" },
  { name: "Whiplash", color: "bg-violet-50 text-violet-700 border-violet-200" },
  { name: "Plantar Fasciitis", color: "bg-amber-50 text-amber-700 border-amber-200" },
  { name: "Frozen Shoulder", color: "bg-rose-50 text-rose-700 border-rose-200" },
  { name: "Piriformis Syndrome", color: "bg-green-50 text-green-700 border-green-200" },
  { name: "Tennis Elbow", color: "bg-orange-50 text-orange-700 border-orange-200" },
  { name: "Carpal Tunnel", color: "bg-indigo-50 text-indigo-700 border-indigo-200" },
  { name: "Scoliosis", color: "bg-pink-50 text-pink-700 border-pink-200" },
  { name: "Osteoarthritis", color: "bg-cyan-50 text-cyan-700 border-cyan-200" },
  { name: "TMJ / Jaw Pain", color: "bg-lime-50 text-lime-700 border-lime-200" },
  { name: "Thoracic Outlet", color: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200" },
];

export default function Conditions() {
  return (
    <section id="conditions" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-12">
          <span className="inline-block bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Conditions</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>We Treat Over 40+ Conditions</h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">If you are unsure whether chiropractic can help your condition, call us for a free phone consultation.</p>
        </motion.div>
        <div className="flex flex-wrap justify-center gap-3">
          {conditions.map(({ name, color }, i) => (
            <motion.span key={name} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              className={`border text-sm font-bold px-5 py-2.5 rounded-full ${color}`}>{name}</motion.span>
          ))}
        </div>
        <p className="text-center text-slate-400 text-sm mt-8">...and many more. <a href="#contact" className="text-teal-600 font-bold hover:underline">Ask us if we treat yours →</a></p>
      </div>
    </section>
  );
}
