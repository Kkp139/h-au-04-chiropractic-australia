"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, CheckCircle, Phone, Mail, Clock, MapPin, CreditCard } from "lucide-react";

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="contact" className="py-24 bg-[#0a1628]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-[1fr_480px] gap-14 items-start">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}>
            <span className="inline-block bg-teal-500/15 border border-teal-500/30 text-teal-400 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">Book a Session</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-5 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              Start Moving
              <span className="block bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text text-transparent">Better Today</span>
            </h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">Same-day and next-day appointments available. Early mornings and evenings for busy professionals. We handle all health fund and WorkCover billing.</p>
            <div className="space-y-5 mb-10">
              {[
                { icon: Phone, label: "Call Us", value: "(07) 3123 4567", href: "tel:0731234567" },
                { icon: Mail, label: "Email", value: "hello@spinealign.com.au", href: "mailto:hello@spinealign.com.au" },
                { icon: MapPin, label: "Location", value: "Level 3, 120 Edward St, Brisbane CBD", href: "#" },
                { icon: Clock, label: "Hours", value: "Mon–Fri 7am–7pm · Sat 8am–2pm", href: "#" },
              ].map(({ icon: Icon, label, value, href }) => (
                <a key={label} href={href} className="flex items-center gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-white/8 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-600 group-hover:border-teal-500 transition-colors">
                    <Icon className="w-5 h-5 text-teal-400 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs font-semibold uppercase tracking-wide">{label}</p>
                    <p className="text-white font-semibold text-sm">{value}</p>
                  </div>
                </a>
              ))}
            </div>
            <div className="bg-teal-500/10 border border-teal-500/20 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-1"><CreditCard className="w-4 h-4 text-teal-400" /><p className="text-teal-300 font-bold text-sm">HCF · Medibank · BUPA · NIB — HICAPS On-site</p></div>
              <p className="text-slate-400 text-sm">Swipe your health fund card on the day and only pay the gap. We also process WorkCover QLD and EAP claims directly.</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}>
            {submitted ? (
              <div className="bg-white/5 border border-teal-500/30 rounded-3xl p-10 text-center">
                <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-5"><CheckCircle className="w-8 h-8 text-white" /></div>
                <h3 className="text-white font-black text-xl mb-2" style={{ fontFamily: "var(--font-display)" }}>Booking Request Received!</h3>
                <p className="text-slate-400">We will call you within 2 hours to confirm your appointment time. See you soon!</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="bg-white/5 border border-white/10 rounded-3xl p-7 space-y-4">
                <h3 className="text-white font-black text-lg mb-2" style={{ fontFamily: "var(--font-display)" }}><Calendar className="w-5 h-5 text-teal-400 inline mr-2" />Book Your Appointment</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 text-xs font-bold mb-1.5 uppercase tracking-wide">First Name *</label>
                    <input required type="text" placeholder="Tom" className="w-full bg-white/8 border border-white/15 focus:border-teal-500/60 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-xs font-bold mb-1.5 uppercase tracking-wide">Last Name *</label>
                    <input required type="text" placeholder="Smith" className="w-full bg-white/8 border border-white/15 focus:border-teal-500/60 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-bold mb-1.5 uppercase tracking-wide">Phone *</label>
                  <input required type="tel" placeholder="04xx xxx xxx" className="w-full bg-white/8 border border-white/15 focus:border-teal-500/60 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-bold mb-1.5 uppercase tracking-wide">Main Complaint</label>
                  <select className="w-full bg-white/8 border border-white/15 focus:border-teal-500/60 text-white rounded-xl px-4 py-3 text-sm outline-none transition-colors">
                    <option value="">Select condition</option>
                    <option>Back Pain (Lower)</option>
                    <option>Back Pain (Upper / Mid)</option>
                    <option>Neck Pain</option>
                    <option>Headaches / Migraines</option>
                    <option>Sports Injury</option>
                    <option>Sciatica</option>
                    <option>Posture / Tech Neck</option>
                    <option>Pregnancy-related Pain</option>
                    <option>WorkCover Injury</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-bold mb-1.5 uppercase tracking-wide">Preferred Chiropractor</label>
                  <select className="w-full bg-white/8 border border-white/15 focus:border-teal-500/60 text-white rounded-xl px-4 py-3 text-sm outline-none transition-colors">
                    <option>No preference (first available)</option>
                    <option>Dr. James Whitfield</option>
                    <option>Dr. Priya Nair</option>
                    <option>Dr. Lachlan Torres</option>
                    <option>Dr. Mia Zhang</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 text-xs font-bold mb-1.5 uppercase tracking-wide">Billing / Referral</label>
                  <select className="w-full bg-white/8 border border-white/15 focus:border-teal-500/60 text-white rounded-xl px-4 py-3 text-sm outline-none transition-colors">
                    <option>Private health fund (HICAPS)</option>
                    <option>Self-pay (no fund)</option>
                    <option>WorkCover QLD</option>
                    <option>EAP Referral</option>
                    <option>DVA Card</option>
                  </select>
                </div>
                <button type="submit" className="w-full flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-black py-4 rounded-xl transition-all shadow-lg shadow-teal-600/30 hover:-translate-y-0.5">
                  <Calendar className="w-5 h-5" /> Book My Appointment
                </button>
                <p className="text-center text-slate-500 text-xs">Or call: <a href="tel:0731234567" className="text-teal-400 hover:underline font-semibold">(07) 3123 4567</a></p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
