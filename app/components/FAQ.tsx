"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  { q: "Do I need a referral to see a chiropractor?", a: "No referral is required. You can book directly with us. However, if you have a WorkCover QLD claim, EAP referral, or private health fund that requires a referral, we can work within those frameworks. Just call us and we will guide you through the process." },
  { q: "Does my private health insurance cover chiropractic?", a: "Most extras/ancillary cover includes chiropractic. We accept all major health funds including HCF, Medibank, BUPA, NIB, and many others. We have HICAPS on-site so you only pay the gap on the day. Check your policy for your annual limit." },
  { q: "Is chiropractic safe?", a: "Yes. Chiropractic is one of the safest health professions in the world. Serious adverse events are extremely rare. Our chiropractors are AHPRA-registered, fully trained, and use techniques appropriate to your age and condition. We conduct a thorough assessment before any treatment." },
  { q: "How long will treatment take?", a: "This varies depending on the condition, how long you have had it, and your overall health. Acute injuries often resolve in 4–8 sessions. Chronic conditions may need longer care. We will give you an honest estimate after your first assessment — no vague timelines or pressure for unnecessary treatment." },
  { q: "Will the adjustment hurt?", a: "Most patients find adjustments comfortable and immediately relieving. You may hear a 'click' sound — this is simply gas being released from the joint and is harmless. Some mild muscle soreness after your first session is normal, similar to starting a new exercise. We always work within your comfort level." },
  { q: "Do you treat children and babies?", a: "Yes. Paediatric chiropractic uses very gentle, low-force techniques — nothing like adult adjustments. We use finger-tip pressure appropriate for the size and age of the child. Dr. Nair has advanced training in paediatric chiropractic." },
  { q: "What is the difference between a chiropractor and a physiotherapist?", a: "Both treat musculoskeletal conditions. Chiropractors focus heavily on spinal adjustment and nervous system function, while physios typically emphasise exercise and manual therapy. Many patients benefit from both. We can refer to and co-manage care with other health professionals when appropriate." },
  { q: "Can I claim on WorkCover QLD?", a: "Yes. We are WorkCover QLD registered providers. Bring your claim number and approval letter to your appointment — we handle all billing directly with WorkCover so there is no out-of-pocket cost for approved claims." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="inline-block bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">FAQs</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900" style={{ fontFamily: "var(--font-display)" }}>Frequently Asked</h2>
        </motion.div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4, ease: "easeOut" as const }}
              className={`bg-white border rounded-2xl overflow-hidden transition-all duration-200 ${open === i ? "border-teal-200 shadow-md shadow-teal-100/50" : "border-slate-200"}`}>
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-slate-50 transition-colors">
                <span className="text-slate-900 font-bold text-sm sm:text-base leading-snug" style={{ fontFamily: "var(--font-display)" }}>{faq.q}</span>
                <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${open === i ? "bg-teal-600 text-white" : "bg-slate-100 text-slate-500"}`}>
                  {open === i ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                </span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" as const }} className="overflow-hidden">
                    <p className="px-6 pb-5 text-slate-500 text-sm leading-relaxed border-t border-slate-100 pt-4">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
