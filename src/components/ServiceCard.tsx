import { motion } from "motion/react";
import { LucideIcon, ArrowUpRight } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  colorClass: string;
  onClick: () => void;
}

export default function ServiceCard({ title, description, icon: Icon, colorClass, onClick }: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={onClick}
      id={`service-card-${title.toLowerCase().replace(/\s+/g, '-')}`}
      className="bg-white border border-slate-150/80 rounded-2xl p-6 hover:shadow-2xl hover:border-slate-300 transition-all cursor-pointer flex flex-col justify-between group h-full"
    >
      <div className="space-y-4">
        {/* Icon & Badge Indicator with color configuration */}
        <div className="flex justify-between items-start">
          <div className={`p-3.5 rounded-xl ${colorClass} bg-opacity-10 text-opacity-100 flex items-center justify-center`}>
            <Icon className="w-6 h-6 shrink-0" />
          </div>
          <span className="text-[10px] bg-slate-100 text-slate-500 font-extrabold px-2 py-0.5 rounded uppercase tracking-wider">
            Fast Filing
          </span>
        </div>

        {/* Text Pitch */}
        <div className="space-y-2">
          <h4 className="text-lg font-black text-slate-800 tracking-tight group-hover:text-amber-600 transition-colors">
            {title}
          </h4>
          <p className="text-sm text-slate-500 leading-relaxed font-medium">
            {description}
          </p>
        </div>
      </div>

      {/* Button link */}
      <div className="pt-6 border-t border-slate-100 mt-4 flex items-center justify-between">
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          className="text-xs font-extrabold text-[#1b2a47] hover:text-amber-600 uppercase tracking-widest flex items-center gap-1 cursor-pointer transition-colors"
        >
          <span>Click Here</span>
        </button>
        <div className="w-8 h-8 rounded-full bg-slate-50 group-hover:bg-[#1b2a47] group-hover:text-white flex items-center justify-center transition-colors">
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
        </div>
      </div>
    </motion.div>
  );
}
