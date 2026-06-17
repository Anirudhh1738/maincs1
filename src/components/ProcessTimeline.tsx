import { CheckSquare, ArrowRight, Sparkles, MessageSquare, ClipboardList, ShieldAlert, Stamp, MailCheck, GraduationCap, HardHat } from "lucide-react";

export default function ProcessTimeline() {
  const steps = [
    { num: "01", name: "Consultation", desc: "Speak with a dedicated CA/CS legal advisor about your specific operations structure." },
    { num: "02", name: "Documentation", desc: "Securely upload required company or brand identities to our encrypted portal." },
    { num: "03", name: "Verification", desc: "Expert assessment for error-free spelling, code matching, and standard clearances." },
    { num: "04", name: "Application", desc: "Drafting of application charters and submission on government filing registers." },
    { num: "05", name: "Processing", desc: "Official government processing under designated registrar scrutiny." },
    { num: "06", name: "Gov Approval", desc: "Successful resolution of objections or checks for regulatory approval." },
    { num: "07", name: "Certificate", desc: "Official trademark seal or business incorporation certificate dispatch by email." },
    { num: "08", name: "Compliance", desc: "Seamless ongoing annual tax filings, PF returns, and modification advisory." }
  ];

  return (
    <section id="processing-methodology-timeline" className="py-16 px-4 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Title details */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs text-[#ea580c] bg-orange-50 border border-orange-200 uppercase font-extrabold px-3 py-1 rounded-full tracking-wide inline-block">
            Our Blueprint
          </span>
          <h3 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight">
            Seamless 8-Step Registration Process
          </h3>
          <p className="text-sm text-slate-500 font-medium">
            From the initial expert free consultation to official certification dispatch, here is how we handle your compliance workload step-by-step.
          </p>
        </div>

        {/* Responsive horizontal/vertical stepped grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((st, i) => (
            <div 
              key={st.num}
              className="bg-slate-50 border border-slate-200 p-5 rounded-2xl relative flex flex-col justify-between group hover:border-[#1b2a47] transition-all"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-black text-indigo-900/15 group-hover:text-[#ea580c] transition-colors">{st.num}</span>
                  <span className="text-[9px] bg-white border border-slate-200 font-extrabold px-2 py-0.5 rounded uppercase text-slate-500">Step {i+1}</span>
                </div>
                
                <div className="space-y-1">
                  <h4 className="text-sm font-black text-slate-800 uppercase tracking-tight group-hover:text-amber-600 transition-colors">{st.name}</h4>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">{st.desc}</p>
                </div>
              </div>

              {/* Decorative line connector */}
              {i < 7 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 -translate-y-1/2 z-10 text-slate-300">
                  <ArrowRight className="w-5 h-5" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
