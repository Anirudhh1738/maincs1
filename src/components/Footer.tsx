import { Facebook, Twitter, Linkedin, Instagram, Scale, Smartphone, ShieldCheck, Mail, Phone, MapPin } from "lucide-react";

interface FooterProps {
  onSelectService: (serviceName: string) => void;
}

export default function Footer({ onSelectService }: FooterProps) {
  const footerGrids = [
    {
      title: "Business Registration",
      items: [
        "Private Limited Company",
        "LLP Registration",
        "One Person Company",
        "Public Limited Company",
        "Section 8 Company"
      ]
    },
    {
      title: "Licenses",
      items: [
        "FSSAI Registration",
        "Import Export Code",
        "BIS Certificate"
      ]
    },
    {
      title: "IP Registrations",
      items: [
        "Trademark Registration",
        "Trademark Renewal",
        "Trademark Objection",
        "Copyright Registration"
      ]
    },
    {
      title: "GST Services",
      items: [
        "GST Registration",
        "GST Return Filing",
        "GST Modification",
        "GST Cancellation"
      ]
    },
    {
      title: "Accounting & Tax",
      items: [
        "Bookkeeping",
        "Tax Planning",
        "PF Return Filing",
        "ESIC Return Filing"
      ]
    },
    {
      title: "Digital Growth Pack",
      items: [
        "Website Development",
        "App Development",
        "Google My Business",
        "SEO Optimization",
        "Social Media Marketing"
      ]
    }
  ];

  return (
    <footer id="main-application-footer" className="bg-[#131e33] text-gray-350 pt-16 pb-8 border-t border-slate-800 text-xs md:text-sm">
      <div className="max-w-7xl mx-auto px-4 space-y-12">
        
        {/* Top Segment: Brand details and App Badges */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          
          {/* Brand Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-[#ea580c] p-2 rounded-lg text-white">
                <Scale className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-black text-white tracking-wider">ONLINE LEGAL INDIA™</h4>
            </div>
            
            <p className="text-xs text-gray-400 font-medium leading-relaxed max-w-sm">
              India's fastest growing automated legal compliance assistance portal. Guided by seasoned attorneys, chartered accountants, and company secretaries.
            </p>

            <div className="flex items-center gap-4 text-gray-400">
              <a href="#" className="hover:text-amber-400 transition-colors"><Facebook className="w-4.5 h-4.5" /></a>
              <a href="#" className="hover:text-amber-400 transition-colors"><Twitter className="w-4.5 h-4.5" /></a>
              <a href="#" className="hover:text-amber-400 transition-colors"><Linkedin className="w-4.5 h-4.5" /></a>
              <a href="#" className="hover:text-amber-400 transition-colors"><Instagram className="w-4.5 h-4.5" /></a>
            </div>
          </div>

          {/* Quick contact card */}
          <div className="lg:col-span-4 space-y-3 font-semibold text-xs text-gray-300">
            <span className="font-extrabold uppercase tracking-widest text-[10px] text-amber-400 block mb-2">Corporate Office</span>
            
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Kariwala Towers, Salt Lake Sector V, Kolkata, India</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <a href="tel:08069029400" className="hover:text-amber-300 transition-colors">08069029400</a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
              <a href="mailto:info@onlinelegalindia.com" className="hover:text-amber-300 transition-colors">info@onlinelegalindia.com</a>
            </div>
          </div>

          {/* App download section */}
          <div className="lg:col-span-3 space-y-3">
            <span className="font-extrabold uppercase tracking-widest text-[10px] text-amber-400 block mb-2">Download App</span>
            <p className="text-xs text-gray-400 font-medium pb-2">Keep your filings and approvals secure in the pocket.</p>
            
            <div className="flex flex-col sm:flex-row gap-2.5">
              {/* Play Store mock */}
              <button className="flex items-center gap-2 bg-slate-900 border border-slate-700 hover:border-slate-500 rounded-lg px-3 py-1.5 transition-all text-left w-full sm:w-auto cursor-pointer">
                <Smartphone className="w-5 h-5 text-amber-500" />
                <div className="text-[10px] leading-tight">
                  <span className="text-[8px] text-gray-500 uppercase block font-bold">Android App on</span>
                  <span className="font-extrabold text-white">Google Play</span>
                </div>
              </button>

              {/* App Store mock */}
              <button className="flex items-center gap-2 bg-slate-900 border border-slate-700 hover:border-slate-500 rounded-lg px-3 py-1.5 transition-all text-left w-full sm:w-auto cursor-pointer">
                <Smartphone className="w-5 h-5 text-sky-400" />
                <div className="text-[10px] leading-tight">
                  <span className="text-[8px] text-gray-500 uppercase block font-bold">iOS App on</span>
                  <span className="font-extrabold text-white">App Store</span>
                </div>
              </button>
            </div>
          </div>

        </div>

        {/* Middle Segment: Comprehensive services grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 py-4">
          {footerGrids.map((grid) => (
            <div key={grid.title} className="space-y-3.5">
              <h5 className="font-extrabold uppercase text-[10px] text-amber-400 tracking-wider">
                {grid.title}
              </h5>
              <div className="space-y-2 text-xs font-semibold text-gray-400">
                {grid.items.map((item) => (
                  <button
                    key={item}
                    onClick={() => onSelectService(item)}
                    className="block text-left hover:text-white transition-colors cursor-pointer w-full"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Segment: Regulatory disclaimer and trademark certification copyright details */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-gray-500 font-semibold">
          <div className="flex items-start gap-2 max-w-xl text-center md:text-left">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <p className="italic">
              <span className="text-gray-400 font-bold block pb-0.5">Legal Disclaimer Notice:</span>
              This website is privately operated by a private corporate agency and is not affiliated with, endorsed by, or representing any government entity or ministry/department inside of India.
            </p>
          </div>

          <p className="text-center md:text-right">
            © 2026 Online Legal India. All rights reserved. <br />
            IP Registration Licensing Desk.
          </p>
        </div>

      </div>
    </footer>
  );
}
