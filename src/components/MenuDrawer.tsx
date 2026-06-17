import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronDown, ChevronRight, CornerDownRight, Handshake, ShieldAlert, Award, FileSpreadsheet, Building2, Landmark, CheckSquare, Sparkles } from "lucide-react";

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectService: (service: string) => void;
}

export default function MenuDrawer({ isOpen, onClose, onSelectService }: MenuDrawerProps) {
  // Collapsible section state
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const handleServiceClick = (serviceName: string) => {
    onSelectService(serviceName);
    onClose();
  };

  // Define structured services data
  const sections = {
    trademark: {
      title: "1. Trademark Registration",
      icon: Award,
      items: [
        "Trademark Registration",
        "Trademark Renewal",
        "Trademark Objection",
        "Trademark Opposition",
        "Trademark Assignment",
        "Logo Design",
        "Series Trademark",
        "Trademark Global",
        "Copyright Registration"
      ]
    },
    companyReg: {
      title: "2. Company Registration",
      icon: Building2,
      subgroups: [
        {
          name: "Incorporation",
          items: [
            "Private Limited Company",
            "LLP Registration",
            "One Person Company",
            "Public Limited Company",
            "Section 8 Company",
            "Business Registration License",
            "Nidhi Company Registration",
            "Indian Subsidiary Registration"
          ]
        },
        {
          name: "Compliance Updates",
          items: [
            "Director DIN e KYC Update",
            "Appointment of Director",
            "Removal of Director",
            "Pvt. Ltd. Winding Up",
            "LLP Winding Up",
            "Increase Authorized Capital",
            "Registered Office Change",
            "Change Company Name",
            "MOA Amendment of Pvt Ltd",
            "MOA Amendment of Public Ltd",
            "MOA Amendment of Section 8",
            "Share Transfer",
            "JanSamarth Registration",
            "Credit Management Analysis",
            "OPC to Pvt Conversion",
            "Pvt to Public Conversion",
            "LLP to Pvt Conversion",
            "Sec-8 Winding Up",
            "Nidhi Winding Up",
            "Indian Subsidiary Windup"
          ]
        }
      ]
    },
    licenses: {
      title: "4. Licenses & Certifications",
      icon: CheckSquare,
      items: [
        "FSSAI Registration",
        "FSSAI Renewal",
        "FSSAI Modification",
        "Import Export Code",
        "IEC Modification",
        "FSSAI Food Labeling Compliance",
        "FSSAI Annual Return Filing",
        "BIS Certificate"
      ]
    },
    taxCompliance: {
      title: "5. Tax & Compliance",
      icon: FileSpreadsheet,
      subgroups: [
        {
          name: "GST Registration & Returns",
          items: [
            "GST Registration",
            "GST Return Filing",
            "GST Nil Return Filing",
            "GST Modification",
            "GSTR-9 Filing",
            "GST LUT Filing",
            "GST E-Way Bill"
          ]
        },
        {
          name: "Annual Filings & Bookkeeping",
          items: [
            "Annual Compliance",
            "Bookkeeping",
            "Tax Planning",
            "Online Bookkeeping",
            "NGO DARPAN",
            "DPT-3 Filing",
            "CSR Filing"
          ]
        },
        {
          name: "Payroll setup",
          items: [
            "PF Registration",
            "ESIC Registration",
            "PF Return Filing",
            "ESIC Return Filing"
          ]
        }
      ]
    },
    legalDisputes: {
      title: "6. Legal Dispute (ODR)",
      icon: ShieldAlert,
      items: [
        "Consumer Dispute",
        "Labour Dispute",
        "Insurance Dispute",
        "Property Dispute",
        "Business Dispute",
        "Other Legal Dispute"
      ]
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Mask */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 transition-opacity"
            id="menu-drawer-backdrop"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#2e4463] text-white z-50 shadow-2xl flex flex-col overflow-hidden"
            id="menu-drawer-element"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-blue-700 bg-[#1b2a47]">
              <div className="flex flex-col">
                <span className="font-extrabold tracking-wider text-yellow-300 text-sm">ONLINE LEGAL INDIA</span>
                <span className="text-[10px] text-gray-350 uppercase">Services Navigation Menu</span>
              </div>
              <button 
                onClick={onClose} 
                className="p-1.5 rounded-lg hover:bg-red-900 border border-slate-600 transition-colors text-white cursor-pointer"
              >
                <X className="w-5.5 h-5.5" />
              </button>
            </div>

            {/* Scrollable Navigation Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              
              {/* TM Section */}
              <div className="border-b border-blue-800 pb-3">
                <button
                  onClick={() => toggleSection("trademark")}
                  className="flex items-center justify-between w-full text-left py-2 hover:text-amber-400 font-bold transition-colors cursor-pointer text-sm"
                >
                  <span className="flex items-center gap-2"><sections.trademark.icon className="w-4 h-4 text-emerald-400" /> {sections.trademark.title}</span>
                  {expandedSection === "trademark" ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
                <AnimatePresence>
                  {expandedSection === "trademark" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-6 mt-1 space-y-1.5 text-xs text-blue-200 border-l border-blue-800"
                    >
                      {sections.trademark.items.map((item) => (
                        <button
                          key={item}
                          onClick={() => handleServiceClick(item)}
                          className="flex items-center gap-1.5 py-1 hover:text-white transition-colors w-full text-left cursor-pointer"
                        >
                          <CornerDownRight className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span>{item}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Company Registration Section */}
              <div className="border-b border-blue-800 pb-3">
                <button
                  onClick={() => toggleSection("company")}
                  className="flex items-center justify-between w-full text-left py-2 hover:text-amber-400 font-bold transition-colors cursor-pointer text-sm"
                >
                  <span className="flex items-center gap-2"><sections.companyReg.icon className="w-4 h-4 text-emerald-400" /> {sections.companyReg.title}</span>
                  {expandedSection === "company" ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
                <AnimatePresence>
                  {expandedSection === "company" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-4 mt-1 border-l border-blue-800 space-y-3"
                    >
                      {sections.companyReg.subgroups.map((sub) => (
                        <div key={sub.name} className="space-y-1">
                          <span className="text-[10px] tracking-wider uppercase font-extrabold text-amber-400 block pb-0.5">{sub.name}</span>
                          <div className="pl-2 space-y-1 text-xs text-blue-200">
                            {sub.items.map((item) => (
                              <button
                                key={item}
                                onClick={() => handleServiceClick(item)}
                                className="flex items-center gap-1 py-1 hover:text-white transition-colors w-full text-left cursor-pointer"
                              >
                                <CornerDownRight className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                                <span>{item}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* ISO Section (Independent quick link) */}
              <div className="border-b border-blue-800 pb-3">
                <button
                  onClick={() => handleServiceClick("ISO Certificate Standards")}
                  className="flex items-center gap-2 py-2 hover:text-amber-400 font-bold transition-colors w-full text-left cursor-pointer text-sm"
                >
                  <Building2 className="w-4 h-4 text-emerald-400" />
                  <span>3. ISO Certification Standard Filing</span>
                </button>
              </div>

              {/* Licenses Section */}
              <div className="border-b border-blue-800 pb-3">
                <button
                  onClick={() => toggleSection("licenses")}
                  className="flex items-center justify-between w-full text-left py-2 hover:text-amber-400 font-bold transition-colors cursor-pointer text-sm"
                >
                  <span className="flex items-center gap-2"><sections.licenses.icon className="w-4 h-4 text-emerald-400" /> {sections.licenses.title}</span>
                  {expandedSection === "licenses" ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
                <AnimatePresence>
                  {expandedSection === "licenses" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-6 mt-1 space-y-1.5 text-xs text-blue-200 border-l border-blue-800"
                    >
                      {sections.licenses.items.map((item) => (
                        <button
                          key={item}
                          onClick={() => handleServiceClick(item)}
                          className="flex items-center gap-1.5 py-1 hover:text-white transition-colors w-full text-left cursor-pointer"
                        >
                          <CornerDownRight className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span>{item}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Tax & Compliance Section */}
              <div className="border-b border-blue-800 pb-3">
                <button
                  onClick={() => toggleSection("tax")}
                  className="flex items-center justify-between w-full text-left py-2 hover:text-amber-400 font-bold transition-colors cursor-pointer text-sm"
                >
                  <span className="flex items-center gap-2"><sections.taxCompliance.icon className="w-4 h-4 text-emerald-400" /> {sections.taxCompliance.title}</span>
                  {expandedSection === "tax" ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
                <AnimatePresence>
                  {expandedSection === "tax" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-4 mt-1 border-l border-blue-800 space-y-3"
                    >
                      {sections.taxCompliance.subgroups.map((sub) => (
                        <div key={sub.name} className="space-y-1">
                          <span className="text-[10px] tracking-wider uppercase font-extrabold text-amber-400 block pb-0.5">{sub.name}</span>
                          <div className="pl-2 space-y-1 text-xs text-blue-200">
                            {sub.items.map((item) => (
                              <button
                                key={item}
                                onClick={() => handleServiceClick(item)}
                                className="flex items-center gap-1 py-1 hover:text-white transition-colors w-full text-left cursor-pointer"
                              >
                                <CornerDownRight className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                                <span>{item}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Legal Dispute (ODR) Section */}
              <div className="border-b border-blue-800 pb-3">
                <button
                  onClick={() => toggleSection("legal")}
                  className="flex items-center justify-between w-full text-left py-2 hover:text-amber-400 font-bold transition-colors cursor-pointer text-sm"
                >
                  <span className="flex items-center gap-2"><sections.legalDisputes.icon className="w-4 h-4 text-emerald-400" /> {sections.legalDisputes.title}</span>
                  {expandedSection === "legal" ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
                <AnimatePresence>
                  {expandedSection === "legal" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-6 mt-1 space-y-1.5 text-xs text-blue-200 border-l border-blue-800"
                    >
                      {sections.legalDisputes.items.map((item) => (
                        <button
                          key={item}
                          onClick={() => handleServiceClick(item)}
                          className="flex items-center gap-1.5 py-1 hover:text-white transition-colors w-full text-left cursor-pointer"
                        >
                          <CornerDownRight className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span>{item}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Direct links 7, 8, 9 */}
              <div className="space-y-4 pt-2">
                <button
                  onClick={() => handleServiceClick("HR, Payroll & Employee Compliance")}
                  className="flex items-center gap-2 hover:text-amber-400 transition-colors cursor-pointer font-bold w-full text-left text-sm"
                >
                  <Handshake className="w-4 h-4 text-amber-400" />
                  <span>7. HR & Payroll Setup</span>
                </button>

                <button
                  onClick={() => handleServiceClick("All Legal Services Catalog")}
                  className="flex items-center gap-2 hover:text-amber-400 transition-colors cursor-pointer font-bold w-full text-left text-sm"
                >
                  <Landmark className="w-4 h-4 text-amber-400" />
                  <span>8. All Registry Services</span>
                </button>

                <button
                  onClick={() => handleServiceClick("Free Compliance Health Audit Check")}
                  className="flex items-center gap-2 text-yellow-300 hover:text-yellow-200 transition-colors cursor-pointer font-extrabold w-full text-left text-sm"
                >
                  <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse animate-duration-1000" />
                  <span>9. Free Business Compliance Check!</span>
                </button>
              </div>

            </div>

            {/* Support Hotline banner */}
            <div className="p-4 bg-[#1b2a47] border-t border-blue-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-gray-400 uppercase font-bold block">Assistance Hotline</span>
                <a href="tel:08069029400" className="text-sm font-black text-amber-300 hover:underline">08069029400</a>
              </div>
              <span className="text-[9px] bg-emerald-600 font-extrabold px-1.5 py-0.5 rounded tracking-wider uppercase text-white animate-pulse">Live Agents Avail</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
