"use client";
import { motion } from "framer-motion";
import { ShieldCheck, Heart, Laptop, CreditCard, Award } from "lucide-react";

const badges = [
  { icon: ShieldCheck, label: "AHPRA Registered", sub: "All chiropractors registered", color: "bg-teal-50 text-teal-700 border-teal-100" },
  { icon: CreditCard, label: "HCF · Medibank · BUPA", sub: "Major health funds accepted", color: "bg-blue-50 text-blue-700 border-blue-100" },
  { icon: Laptop, label: "Telehealth Available", sub: "Online consultations", color: "bg-indigo-50 text-indigo-700 border-indigo-100" },
  { icon: Heart, label: "WorkCover QLD", sub: "Workplace injury claims", color: "bg-rose-50 text-rose-700 border-rose-100" },
  { icon: Award, label: "CAA Member", sub: "Chiropractic Assoc. of Aust.", color: "bg-amber-50 text-amber-700 border-amber-100" },
];

export default function TrustBar() {
  return (
    <section className="py-10 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-wrap justify-center gap-3">
          {badges.map(({ icon: Icon, label, sub, color }, i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4, ease: "easeOut" as const }}
              className={`flex items-center gap-3 border rounded-2xl px-5 py-3 ${color}`}>
              <Icon className="w-5 h-5 flex-shrink-0" />
              <div>
                <p className="text-sm font-bold leading-tight">{label}</p>
                <p className="text-xs opacity-70 font-medium">{sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
