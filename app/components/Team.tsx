"use client";
import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";

const team = [
  {
    name: "Dr. James Whitfield",
    title: "Principal Chiropractor",
    quals: "B.Chiro (Hons), MSc Sports Med",
    bio: "15 years experience. Former team chiropractor for a Brisbane NRL club. Specialises in sports injury management and performance optimisation.",
    creds: ["AHPRA Registered", "CAA Fellow", "Sports Chiro"],
    gradient: "from-teal-400 to-teal-600",
  },
  {
    name: "Dr. Priya Nair",
    title: "Senior Chiropractor",
    quals: "B.Chiro, Cert. Dry Needling",
    bio: "Specialises in pregnancy and paediatric chiropractic. Completed advanced training in Webster Technique and gentle low-force adjusting methods.",
    creds: ["AHPRA Registered", "Webster Certified", "Paediatric Chiro"],
    gradient: "from-blue-400 to-blue-600",
  },
  {
    name: "Dr. Lachlan Torres",
    title: "Chiropractor & Rehab Specialist",
    quals: "B.Chiro, Cert. Clinical Rehab",
    bio: "Integrates chiropractic adjustments with structured exercise rehabilitation programs. Passionate about getting patients back to the activities they love.",
    creds: ["AHPRA Registered", "Rehab Specialist", "Dry Needling"],
    gradient: "from-violet-400 to-violet-600",
  },
  {
    name: "Dr. Mia Zhang",
    title: "Chiropractor",
    quals: "B.Chiro (Hons), Cert. Nutrition",
    bio: "Takes a whole-person approach combining spinal care with lifestyle and nutritional advice. Special interest in headache, migraine, and stress-related conditions.",
    creds: ["AHPRA Registered", "Nutrition Cert.", "Headache Specialist"],
    gradient: "from-rose-400 to-rose-600",
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Our Team</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Meet Your Chiropractors</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">AHPRA-registered, experienced, and genuinely passionate about getting you pain-free and back to living fully.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map(({ name, title, quals, bio, creds, gradient }, i) => (
            <motion.div key={name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" as const }}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-2xl font-black mb-4 shadow-lg`} style={{ fontFamily: "var(--font-display)" }}>
                {name.split(" ").map(w => w[0]).join("").slice(1, 3)}
              </div>
              <h3 className="text-slate-900 font-black text-base mb-0.5" style={{ fontFamily: "var(--font-display)" }}>{name}</h3>
              <p className="text-teal-600 font-bold text-xs mb-1">{title}</p>
              <div className="flex items-center gap-1 mb-3">
                <GraduationCap className="w-3 h-3 text-slate-400 flex-shrink-0" />
                <p className="text-slate-400 text-xs">{quals}</p>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">{bio}</p>
              <div className="flex flex-wrap gap-1.5">
                {creds.map((c) => (
                  <span key={c} className="flex items-center gap-0.5 text-[10px] font-bold text-teal-700 bg-teal-50 border border-teal-100 px-2 py-0.5 rounded-full">
                    <Award className="w-2.5 h-2.5" /> {c}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
