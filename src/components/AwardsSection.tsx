import { Award, ShieldCheck, Star, Users, Flame } from "lucide-react";

export default function AwardsSection() {
  const awards = [
    {
      title: "ISO 9001:2015 Cert",
      desc: "International standard for pristine legal service quality management systems.",
      badge: "ISO Certified",
      color: "border-indigo-200 bg-indigo-50/50 text-indigo-900"
    },
    {
      title: "Zee Business Award",
      desc: "Recognized as the fastest-growing compliance platform in the SME segment.",
      badge: "National Media",
      color: "border-amber-200 bg-amber-50/50 text-amber-900"
    },
    {
      title: "National Startup India",
      desc: "Officially recognized under the Department of Industrial Policy and Promotion.",
      badge: "Startup India",
      color: "border-emerald-200 bg-emerald-50/50 text-emerald-900"
    },
    {
      title: "TEDx Recognition",
      desc: "Founder invited to outline plans for the future of digital legal aid to Indian SMEs.",
      badge: "TEDx Speaker",
      color: "border-rose-200 bg-rose-50/50 text-rose-900"
    }
  ];

  return (
    <section id="corporate-awards-accreditation-grid" className="py-16 px-4 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section title header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs text-amber-700 bg-amber-50 border border-amber-200 uppercase font-extrabold px-3 py-1 rounded-full tracking-wide inline-block">
            Accreditations
          </span>
          <h3 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight">
            Our Certifications & Awards
          </h3>
          <p className="text-sm text-slate-500 font-medium">
            We operate at the highest echelons of professional standards. Here are the national bodies and organizations that have formally recognized our initiatives.
          </p>
        </div>

        {/* Awards grid list layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {awards.map((aw, idx) => (
            <div 
              key={idx}
              className={`border p-6 rounded-2xl flex flex-col justify-between space-y-4 hover:shadow-lg transition-all ${aw.color}`}
            >
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <div className="bg-white p-2.5 rounded-xl border border-slate-150 shadow-sm inline-flex items-center justify-center">
                    <Award className="w-5 h-5 text-amber-500 fill-amber-500/10" />
                  </div>
                  <span className="text-[9px] font-extrabold uppercase tracking-widest bg-white border border-slate-200/90 px-2 py-0.5 rounded text-slate-600 shadow-sm">
                    {aw.badge}
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="text-md font-black text-slate-850 tracking-tight">{aw.title}</h4>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">{aw.desc}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-[10px] text-slate-500 font-extrabold uppercase tracking-wide border-t border-slate-200/50 pt-2 grid-cols-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Verified accreditation</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
