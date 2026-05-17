import { Bone, Phone, Mail, MapPin, Clock } from "lucide-react";

const services = ["Back & Neck Pain", "Sports Injuries", "Posture Correction", "Headache & Migraine", "Pregnancy Care", "Rehabilitation", "WorkCover QLD", "Dry Needling"];

export default function Footer() {
  return (
    <footer className="bg-[#060e1a] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-teal-600 flex items-center justify-center"><Bone className="w-5 h-5 text-white" /></div>
              <span className="text-white font-black text-lg" style={{ fontFamily: "var(--font-display)" }}>Spine<span className="text-teal-400">Align</span></span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">AHPRA-registered chiropractors in Brisbane CBD. Evidence-based treatment for back pain, sports injuries, headaches and more. HCF, Medibank, BUPA and WorkCover accepted.</p>
            <a href="tel:0731234567" className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-colors">
              <Phone className="w-4 h-4" /> (07) 3123 4567
            </a>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest" style={{ fontFamily: "var(--font-display)" }}>Services</h4>
            <ul className="space-y-2.5">{services.map((s) => <li key={s}><a href="#services" className="text-slate-400 hover:text-teal-400 text-sm transition-colors">{s}</a></li>)}</ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest" style={{ fontFamily: "var(--font-display)" }}>Conditions</h4>
            <ul className="space-y-2.5">{["Sciatica", "Herniated Disc", "Whiplash", "Frozen Shoulder", "Plantar Fasciitis", "Scoliosis"].map((t) => <li key={t}><span className="text-slate-400 text-sm">{t}</span></li>)}</ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest" style={{ fontFamily: "var(--font-display)" }}>Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3"><Phone className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" /><a href="tel:0731234567" className="text-slate-400 hover:text-teal-400 text-sm">(07) 3123 4567</a></li>
              <li className="flex items-start gap-3"><Mail className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" /><a href="mailto:hello@spinealign.com.au" className="text-slate-400 hover:text-teal-400 text-sm">hello@spinealign.com.au</a></li>
              <li className="flex items-start gap-3"><MapPin className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" /><span className="text-slate-400 text-sm">Level 3, 120 Edward St<br />Brisbane CBD QLD 4000</span></li>
              <li className="flex items-start gap-3"><Clock className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" /><span className="text-slate-400 text-sm">Mon–Fri 7am–7pm<br />Saturday 8am–2pm</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs">© {new Date().getFullYear()} SpineAlign Chiropractic. All rights reserved. Brisbane, QLD.</p>
          <div className="flex flex-wrap items-center gap-4 text-slate-600 text-xs">
            <span>✓ AHPRA Registered</span><span>✓ HCF · Medibank · BUPA</span><span>✓ WorkCover QLD</span><span>✓ CAA Member</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
