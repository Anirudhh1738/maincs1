import { Award, Building2, Landmark, ShieldCheck, FileSpreadsheet, CheckSquare } from "lucide-react";
import ServiceCard from "./ServiceCard";

interface ServicesProps {
  onOpenRegisterWithService: (service: string) => void;
}

const SERVICES_LIST = [
  {
    title: "Trademark Registration",
    description: "Protect your brand name, logo, and slogan legally in India. Complete corporate brand lock.",
    icon: Award,
    colorClass: "bg-amber-600 text-amber-600"
  },
  {
    title: "Company Registration",
    description: "Incorporate Private Ltd, LLP, OPC, and register state business licenses with confidence.",
    icon: Building2,
    colorClass: "bg-blue-600 text-blue-600"
  },
  {
    title: "GST Services",
    description: "Outsource your GST Registration, monthly Return filing, modifications, or Nil filing compliance.",
    icon: Landmark,
    colorClass: "bg-green-600 text-green-600"
  },
  {
    title: "Import Export License",
    description: "Complete fast-track DGFT registration and modification desk to kickstart overseas trades.",
    icon: CheckSquare,
    colorClass: "bg-purple-600 text-purple-600"
  },
  {
    title: "FSSAI Registration",
    description: "Secure vital Indian Food License clearances, renewals, labelling compliances, and annual filings.",
    icon: ShieldCheck,
    colorClass: "bg-orange-600 text-orange-600"
  }
];

export default function Services({ onOpenRegisterWithService }: ServicesProps) {
  return (
    <section 
      id="core-services-section" 
      className="py-16 px-4 bg-slate-50/50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header content */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs text-[#1e3a8a] bg-blue-50 border border-blue-200 uppercase font-extrabold px-3 py-1 rounded-full tracking-wide">
            Our Offerings
          </span>
          <h3 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight">
            Register Your Business, Secure Your Brand
          </h3>
          <p className="text-sm text-slate-500 font-medium">
            Join thousands of founders who rely on Online Legal India for hassle-free corporate setup, IP protection, and tax filings. Guided by experts.
          </p>
        </div>

        {/* Responsive Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_LIST.map((srv) => (
            <div key={srv.title}>
              <ServiceCard
                title={srv.title}
                description={srv.description}
                icon={srv.icon}
                colorClass={srv.colorClass}
                onClick={() => onOpenRegisterWithService(srv.title)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
