import { Star, Smile, Trophy, Award } from "lucide-react";

export default function Stats() {
  const statsList = [
    {
      title: "5 Lakh+ Happy Customers",
      desc: "Delivering continuous corporate filing peace of mind.",
      icon: Smile,
      secondaryText: "98.5% Retained Clients"
    },
    {
      title: "6,000+ Google Reviews",
      desc: "With a verified average rating of 4.9 out of 5 stars.",
      icon: Star,
      secondaryText: "Rated ⭐⭐⭐⭐⭐"
    }
  ];

  return (
    <section id="trust-statistics-section" className="py-12 px-4 bg-emerald-800 text-white border-b border-emerald-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Pitch info */}
        <div className="space-y-4 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 bg-emerald-700 border border-emerald-600 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wide">
            <Trophy className="w-3.5 h-3.5 text-amber-300" />
            <span>National Recognition</span>
          </div>
          <h3 className="text-2xl md:text-4.5xl font-black tracking-tight leading-none">
            Trusted by Entrepreneurs Across India
          </h3>
          <p className="text-emerald-100/95 text-xs md:text-sm font-medium leading-relaxed max-w-lg">
            We operate under pristine service level guidelines to ensure your company registration documents, trademark protection certificates, and tax filings are generated with speed and accuracy.
          </p>
        </div>

        {/* Dynamic Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {statsList.map((stat, index) => (
            <div 
              key={index}
              className="bg-emerald-900/60 border border-emerald-700/50 p-6 rounded-2xl flex flex-col justify-between space-y-4 hover:border-emerald-500 transition-all shadow-lg"
            >
              <div className="flex justify-between items-start">
                <div className="bg-emerald-800 p-3 rounded-xl border border-emerald-700">
                  <stat.icon className="w-6 h-6 text-amber-300 fill-amber-300/20" />
                </div>
                <span className="text-[10px] text-emerald-300 uppercase font-bold tracking-wider">Verified</span>
              </div>

              <div className="space-y-1">
                <h4 className="text-xl md:text-2xl font-black text-white tracking-tight">{stat.title}</h4>
                <p className="text-xs text-emerald-100/80 font-medium leading-relaxed">{stat.desc}</p>
              </div>

              <span className="text-[11px] font-extrabold text-amber-300">{stat.secondaryText}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
