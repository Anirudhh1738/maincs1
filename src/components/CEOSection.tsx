import { Award, CheckCircle, ShieldCheck, Bookmark, Milestone } from "lucide-react";

export default function CEOSection() {
  return (
    <section id="executive-leadership-section" className="py-16 px-4 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
          
          {/* Left Column: Styled Portrait Graphic/Hero Area */}
          <div className="lg:col-span-5 bg-radial from-slate-900 to-[#1b2a47] p-8 md:p-12 flex flex-col justify-between text-white relative">
            <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(27,42,71,0.85),rgba(10,16,29,0.95))] z-0" />
            
            {/* Visual content */}
            <div className="relative z-10 space-y-6">
              <span className="text-[10px] bg-amber-500 text-slate-900 font-extrabold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
                Corporate Leadership
              </span>
              
              {/* Fallback elegant illustration of leadership when raw portrait image isn't available */}
              <div className="w-40 h-40 rounded-full mx-auto bg-gradient-to-tr from-amber-400 to-orange-500 p-1 shadow-2xl flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-[#1b2a47] flex flex-col items-center justify-center text-center">
                  <span className="text-3xl font-black text-amber-300">RK</span>
                  <span className="text-[9px] uppercase tracking-widest text-[#94a3b8] font-bold">Founder & CEO</span>
                </div>
              </div>

              <div className="text-center">
                <h4 className="text-xl font-bold tracking-tight text-white">Rohit Kumar</h4>
                <p className="text-xs text-amber-300 font-bold uppercase tracking-widest mt-1">Founder & Chief Executive Officer</p>
                <p className="text-[10px] text-slate-400 mt-1">Advocate & Corporate Compliance Strategist</p>
              </div>
            </div>

            {/* Achievement details */}
            <div className="relative z-10 pt-8 mt-8 border-t border-slate-700/60 grid grid-cols-2 gap-4 text-center">
              <div>
                <span className="text-2xl font-black text-amber-400 block">12+ Yrs</span>
                <span className="text-[9px] text-slate-405 uppercase font-bold tracking-wide">Legal Experience</span>
              </div>
              <div>
                <span className="text-2xl font-black text-amber-400 block">10,000+</span>
                <span className="text-[9px] text-slate-405 uppercase font-bold tracking-wide">Consultations</span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Story & Highlights */}
          <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-center space-y-6">
            <div className="space-y-2">
              <span className="text-xs text-[#ea580c] font-black uppercase tracking-wider block">Founding Narrative</span>
              <h3 className="text-2.5xl md:text-3xl font-black text-slate-800 tracking-tight leading-snug">
                "Our Vision is Simple: Make Legal Services Affordable & Fast Across Every Corner of India."
              </h3>
            </div>

            <div className="space-y-4 text-sm text-slate-600 leading-relaxed font-medium">
              <p>
                Established with a vision to digitize legal documentation, <span className="font-bold text-[#1b2a47]">Online Legal India</span> represents the perfect synergy between veteran CA/CS corporate legal councils and cloud filing software automation.
              </p>
              <p>
                Whether you are a sole proprietor launching your first online store, or an established enterprise requiring ongoing annual GST return filings and payroll management, our expert desks handle the government filing complexities so you can focus entirely on your business growth.
              </p>
            </div>

            {/* Verification checklist bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4">
              {[
                "Government Approved Filing Channels",
                "ISO 9051 Standards of Service Guard",
                "Dedicated Attorney Representation",
                "Zero Dark Costs & Transparent Pricing"
              ].map((bullet, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-xs text-slate-700 font-bold">{bullet}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
