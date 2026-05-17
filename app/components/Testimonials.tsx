"use client";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "Dan M.", suburb: "New Farm", rating: 5, text: "Had chronic lower back pain for 3 years. Dr. Whitfield fixed the root cause in 6 sessions — I had tried physio and massage for 2 years with no lasting result. Wish I had come sooner.", service: "Back Pain", gradient: "from-teal-50 to-teal-100/50", border: "border-teal-200" },
  { name: "Claire B.", suburb: "Paddington", rating: 5, text: "The dry needling and spinal adjustments worked wonders for my tension headaches. I was getting 4–5 per week; now I get maybe one a month. Absolutely life changing.", service: "Headaches", gradient: "from-violet-50 to-violet-100/50", border: "border-violet-200" },
  { name: "Josh T.", suburb: "West End", rating: 5, text: "Came in after a footy injury — couldn't run without pain. Dr. Torres built me a rehab program alongside adjustments and got me back on the field in 5 weeks.", service: "Sports Injury", gradient: "from-blue-50 to-blue-100/50", border: "border-blue-200" },
  { name: "Sarah K.", suburb: "Ascot", rating: 5, text: "Dr. Nair treated me throughout my pregnancy. Her gentle approach was perfect. I had no idea how much my pelvis was out of alignment until she fixed it. Zero back pain in trimester 3!", service: "Pregnancy", gradient: "from-rose-50 to-rose-100/50", border: "border-rose-200" },
  { name: "Mark P.", suburb: "South Brisbane", rating: 5, text: "WorkCover claim was handled completely by SpineAlign. No stress, no paperwork, just showed up and got treated. Great team who genuinely care about your recovery.", service: "WorkCover", gradient: "from-amber-50 to-amber-100/50", border: "border-amber-200" },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Patient Stories</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Real Results, Real People</h2>
          <div className="flex items-center justify-center gap-2">
            <div className="flex gap-0.5">{[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}</div>
            <span className="text-slate-700 font-bold">4.9 / 5</span>
            <span className="text-slate-400 text-sm">· 210+ verified Google reviews</span>
          </div>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map(({ name, suburb, rating, text, service, gradient, border }, i) => (
            <motion.div key={name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className={`bg-gradient-to-br ${gradient} border ${border} rounded-2xl p-6 relative`}>
              <Quote className="w-8 h-8 text-teal-200 absolute top-5 right-5 opacity-50" />
              <div className="flex gap-0.5 mb-4">{[...Array(rating)].map((_, j) => <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />)}</div>
              <p className="text-slate-700 text-sm leading-relaxed mb-5 font-medium">&ldquo;{text}&rdquo;</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-teal-600 flex items-center justify-center text-white text-sm font-black" style={{ fontFamily: "var(--font-display)" }}>{name[0]}</div>
                  <div>
                    <p className="text-slate-900 font-bold text-sm">{name}</p>
                    <p className="text-slate-400 text-xs">{suburb}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-teal-700 bg-teal-100 px-2.5 py-1 rounded-full">{service}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
