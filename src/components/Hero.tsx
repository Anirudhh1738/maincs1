import { motion } from "motion/react";
import { ShieldAlert, Users, CheckCircle, Scale, Milestone, Sparkles } from "lucide-react";

interface HeroProps {
  onOpenRegister: () => void;
}

export default function Hero({ onOpenRegister }: HeroProps) {
  return (
    <section 
      id="hero-banner-section" 
      className="relative overflow-hidden bg-radial from-slate-900 via-[#131e33] to-[#0a101d] text-white py-16 px-4 md:py-24 border-b border-slate-800"
    >
      {/* Decorative ambient background light */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Columns: Text & CTA */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/30 text-blue-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mx-auto lg:mx-0">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" />
            <span>Fastest-Growing Legal Platform</span>
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight md:leading-none">
            Business Registration <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
              & Compliance Services
            </span>
          </h2>

          <p className="text-gray-300 md:text-lg max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
            India’s fastest-growing digital legal and corporate compliance platform. Speak directly with legal experts and automate your incorporations and certifications today.
          </p>

          {/* Quick trust metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 max-w-lg mx-auto lg:mx-0 text-left pt-2">
            {[
              { text: "100% Secure Process", icon: CheckCircle },
              { text: "Dedicated Support Agent", icon: Users },
              { text: "Government Approved", icon: Scale }
            ].map((metric, idx) => (
              <div key={idx} className="flex items-center gap-2 bg-slate-800/40 border border-slate-700/50 p-2.5 rounded-lg">
                <metric.icon className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs text-gray-300 font-semibold">{metric.text}</span>
              </div>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
            <button
              onClick={onOpenRegister}
              className="w-full sm:w-auto bg-[#ea580c] hover:bg-[#d97706] text-white font-extrabold px-8 py-4 rounded-xl shadow-lg shadow-orange-600/20 text-md transition-all active:scale-95 transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Register Your Business Now</span>
              <span className="w-2 h-2 rounded-full bg-white animate-ping" />
            </button>
            
            <a 
              href="tel:08069029400"
              className="w-full sm:w-auto border border-gray-600 hover:border-white hover:bg-slate-800/30 text-white font-bold px-8 py-4 rounded-xl text-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Call Local Expert</span>
            </a>
          </div>
        </div>

        {/* Right Columns: Styled Legal Bento Card Grid */}
        <div className="lg:col-span-5 relative">
          <div className="relative mx-auto max-w-md lg:max-w-none bg-slate-800/20 border border-slate-700/60 p-6 rounded-3xl backdrop-blur-md shadow-2xl">
            {/* Embedded Gavel Vector-style graphic */}
            <div className="absolute -top-6 -right-6 bg-orange-600 p-4 rounded-2xl shadow-lg border border-orange-500/50 flex items-center justify-center animate-bounce animate-duration-[3000ms]">
              <Scale className="w-8 h-8 text-white" />
            </div>

            <div className="space-y-6">
              <div className="border-b border-slate-700/60 pb-4">
                <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">Corporate Registration Desk</div>
                <h3 className="text-xl font-bold">Fast & Legally Secure Incorporation</h3>
              </div>

              {/* Steps graphic inline */}
              <div className="space-y-4">
                {[
                  { step: "01", title: "Submit Form & Documents", desc: "Instantly register online in 2 mins." },
                  { step: "02", title: "Verification by CA/CS", desc: "Expert assessment for error-free filings." },
                  { step: "03", title: "Certificate Dispatch", desc: "Receive official registry certifications by email." }
                ].map((s) => (
                  <div key={s.step} className="flex gap-3">
                    <span className="text-xs bg-slate-700 text-amber-300 font-extrabold w-6 h-6 rounded-full flex items-center justify-center shrink-0">
                      {s.step}
                    </span>
                    <div>
                      <h4 className="text-sm font-extrabold text-white">{s.title}</h4>
                      <p className="text-xs text-gray-400 font-medium">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Badge info */}
              <div className="pt-4 mt-2 border-t border-slate-700/60 flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="w-7 h-7 rounded-full bg-indigo-650 flex items-center justify-center text-[10px] border-2 border-slate-800 font-bold">IN</div>
                  <div className="w-7 h-7 rounded-full bg-emerald-650 flex items-center justify-center text-[10px] border-2 border-slate-800 font-bold">TM</div>
                  <div className="w-7 h-7 rounded-full bg-amber-650 flex items-center justify-center text-[10px] border-2 border-slate-800 font-bold">GST</div>
                </div>
                <span className="text-xs text-amber-300/90 font-semibold">Government Registered Legal Entity</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
