"use client";
import { motion } from "framer-motion";
import { Bone, Activity, Zap, ArrowRight, RefreshCw, Baby, Users, Dumbbell } from "lucide-react";

const services = [
  {
    icon: Bone,
    title: "Back & Neck Pain",
    desc: "Targeted spinal adjustments and soft tissue therapy to relieve chronic and acute pain at the source. Relief often felt from session one.",
    tags: ["Lumbar", "Cervical", "Disc Issues"],
    color: "bg-teal-100 text-teal-700",
    hover: "group-hover:border-teal-200",
  },
  {
    icon: Activity,
    title: "Sports Injuries",
    desc: "From weekend warriors to elite athletes — treatment and rehabilitation for sports-related strains, sprains, and overuse injuries.",
    tags: ["Hamstring", "Shoulder", "ITB"],
    color: "bg-blue-100 text-blue-700",
    hover: "group-hover:border-blue-200",
  },
  {
    icon: RefreshCw,
    title: "Posture Correction",
    desc: "Comprehensive posture assessments and corrective exercise programs to fix the root cause of desk worker pain and tech neck.",
    tags: ["Tech Neck", "Scoliosis", "Forward Head"],
    color: "bg-violet-100 text-violet-700",
    hover: "group-hover:border-violet-200",
  },
  {
    icon: Zap,
    title: "Headache & Migraine",
    desc: "Cervicogenic headaches respond exceptionally well to chiropractic care. We identify and treat the spinal triggers causing your pain.",
    tags: ["Cervicogenic", "Tension", "Migraine"],
    color: "bg-amber-100 text-amber-700",
    hover: "group-hover:border-amber-200",
  },
  {
    icon: Baby,
    title: "Pregnancy & Paediatric",
    desc: "Gentle, safe adjustments for expectant mothers and children. We use specific low-force techniques appropriate for all ages.",
    tags: ["Prenatal", "Infant", "Adolescent"],
    color: "bg-pink-100 text-pink-700",
    hover: "group-hover:border-pink-200",
  },
  {
    icon: Dumbbell,
    title: "Rehabilitation",
    desc: "Structured exercise rehabilitation programs to restore strength, stability, and function after injury or surgery.",
    tags: ["Strength", "Mobility", "Return to Sport"],
    color: "bg-green-100 text-green-700",
    hover: "group-hover:border-green-200",
  },
  {
    icon: Users,
    title: "Workplace Injuries",
    desc: "WorkCover QLD registered. We handle the paperwork so you can focus on recovery. Ergonomic assessments also available.",
    tags: ["WorkCover", "Ergonomics", "Whiplash"],
    color: "bg-orange-100 text-orange-700",
    hover: "group-hover:border-orange-200",
  },
  {
    icon: ArrowRight,
    title: "Dry Needling",
    desc: "Trigger point dry needling to release muscle knots and reduce pain and tension in the muscles surrounding the spine.",
    tags: ["Myofascial", "Trigger Points", "Recovery"],
    color: "bg-rose-100 text-rose-700",
    hover: "group-hover:border-rose-200",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">What We Treat</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Services We Offer</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">Evidence-based chiropractic and rehabilitation services for all ages. If you are in pain, we can help.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map(({ icon: Icon, title, desc, tags, color, hover }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: "easeOut" as const }}
              className={`group bg-white border border-slate-200 ${hover} rounded-2xl p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300`}>
              <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-slate-900 font-bold text-base mb-2" style={{ fontFamily: "var(--font-display)" }}>{title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">{desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {tags.map((t) => <span key={t} className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">{t}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
