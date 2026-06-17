import { PhoneCall, ShieldAlert, Sparkles } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="corporate-briefing-call-cta" className="py-12 px-4 bg-slate-100 border-b border-slate-200">
      <div className="max-w-4xl mx-auto">
        <div className="bg-emerald-700 rounded-3xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 border border-emerald-600">
          {/* Ambient visual glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600 rounded-full blur-2xl opacity-50 pointer-events-none" />

          <div className="space-y-3 text-center md:text-left relative z-10 max-w-lg">
            <div className="inline-flex items-center gap-1.5 bg-emerald-800 border border-emerald-600 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-amber-300">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>CA/CS Legal Hotline</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-black tracking-tight leading-none text-white">
              How We Can Help You?
            </h3>
            <p className="text-emerald-100 text-xs md:text-sm font-medium leading-relaxed">
              Connect directly with our corporate legal counsel experts today for free assessment advice or status checking.
            </p>
          </div>

          <div className="relative z-10 shrink-0 w-full md:w-auto">
            <a
              href="tel:08069029400"
              className="w-full md:w-auto bg-amber-400 hover:bg-amber-350 active:scale-95 text-[#1b2a47] font-black px-8 py-4 rounded-2xl text-center text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer border border-amber-300"
              id="cta-hotline-contact-now-button"
            >
              <PhoneCall className="w-4.5 h-4.5 animate-bounce" />
              <span>Contact Now</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
