import { Milestone, Landmark, Building, Briefcase, Award } from "lucide-react";

export default function BrandPartners() {
  const partners = [
    { name: "TATA", colorClass: "text-[#005e9c]", font: "font-serif text-xl tracking-widest font-black" },
    { name: "Paytm", colorClass: "text-[#00b9f5]", font: "font-sans text-xl italic font-extrabold tracking-tight" },
    { name: "ICICI Bank", colorClass: "text-[#9c27b0]", font: "font-sans text-lg font-black tracking-tight" },
    { name: "HDFC BANK", colorClass: "text-[#003366]", font: "font-sans text-base font-black tracking-wider" },
    { name: "SBI Mutual Fund", colorClass: "text-[#0d9488]", font: "font-sans text-sm font-bold tracking-tight" }
  ];

  return (
    <section id="corporate-partnerships-bar" className="py-10 bg-slate-100 border-b border-slate-250">
      <div className="max-w-7xl mx-auto px-4 space-y-6 text-center">
        <span className="text-[10px] text-gray-500 uppercase font-extrabold tracking-widest block">
          Corporate Clients & Trust Portfolio
        </span>

        {/* Flexible container */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 opacity-80">
          {partners.map((p, i) => (
            <div 
              key={i} 
              className="bg-white px-5 py-3.5 rounded-xl border border-slate-200/80 shadow-sm flex items-center gap-1.5 filter grayscale hover:grayscale-0 transition-all cursor-default"
            >
              <Briefcase className="w-4 h-4 text-slate-400" />
              <span className={`${p.colorClass} ${p.font}`}>{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
