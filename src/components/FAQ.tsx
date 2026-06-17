import { useState } from "react";
import { ChevronDown, ChevronUp, Search, Sparkles, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const faqData: FAQItem[] = [
    {
      question: "What is company registration?",
      answer: "Company registration is the official legal process by which a corporate entity is incorporated with the Ministry of Corporate Affairs (MCA) in India. It secures a unique Corporate Identification Number (CIN), establishing your company as a separate legal entity with powers of limited liability.",
      category: "Incorporation"
    },
    {
      question: "How long does it take to register a Private Limited Company?",
      answer: "With Online Legal India, the fast-track company registration process generally takes around 7 to 10 working days. This timeline includes preparing DSC (Digital Signature Certificates), DIN (Director Identification Number) approval, name reservation, MCA document submission, and receipt of the Certificate of Incorporation.",
      category: "Incorporation"
    },
    {
      question: "What documents are required for Trademark Registration?",
      answer: "For a trademark application, you typically require: (1) Identity proof of the applicant (PAN, Aadhaar), (2) Address proof of the business, (3) A clear JPEG/SVG format logo design or brand name text, (4) In case of pre-existence, a User Affidavit claiming prior brand use, and (5) A signed Power of Attorney authorizing our legal experts to represent you before the IP Registry.",
      category: "Trademark"
    },
    {
      question: "What is GST registration and who needs it?",
      answer: "GST (Goods and Services Tax) registration is mandatory for any business in India whose annual turnover exceeds ₹40 Lakhs (for supply of goods) or ₹20 Lakhs (for supply of services). It is also compulsory for all e-commerce sellers, interstate traders, and casual taxable entities regardless of turnover.",
      category: "Taxation"
    },
    {
      question: "Do you provide annual accounting & compliance support?",
      answer: "Yes, we provide end-to-end annual corporate maintenance support. This includes preparing balance sheets, continuous bookkeeping, filing of GSTR monthly returns, auditing corporate records, filing DPT-3 or CSR declarations, and executing yearly income tax filings overseen by certified CA/CS councils.",
      category: "Compliance"
    }
  ];

  const toggleAccordion = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  const filteredFAQs = faqData.filter(item => 
    item.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="frequently-asked-questions" className="py-16 px-4 bg-slate-50 border-b border-slate-200">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Title Details */}
        <div className="text-center space-y-3">
          <span className="text-xs text-[#ea580c] bg-orange-50 border border-orange-200 uppercase font-extrabold px-3 py-1 rounded-full tracking-wide inline-block">
            Resolve Doubts
          </span>
          <h3 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight">
            Frequently Asked Questions
          </h3>
          <p className="text-sm text-slate-505 font-medium max-w-xl mx-auto">
            Review detailed answers to standard director queries regarding company registry timelines, trademark objections, food safety licenses, and tax procedures.
          </p>
        </div>

        {/* Search input to browse FAQs */}
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3.5 top-3 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search FAQs (e.g. GST, documents)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-200 focus:border-[#1b2a47] rounded-xl outline-none text-sm font-medium shadow-sm"
          />
        </div>

        {/* Accordions layout */}
        <div className="space-y-3">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((item, idx) => {
              const isOpen = expandedIndex === idx;
              return (
                <div 
                  key={idx}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:border-slate-305 transition-all"
                >
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-slate-800 text-sm md:text-base cursor-pointer focus:outline-none hover:text-amber-600 transition-colors"
                  >
                    <span className="flex items-center gap-2"><HelpCircle className="w-4 h-4 text-emerald-500 shrink-0" /> {item.question}</span>
                    <span className="p-1 rounded-lg bg-slate-50 text-slate-500 shrink-0">
                      {isOpen ? <ChevronUp className="w-4.5 h-4.5" /> : <ChevronDown className="w-4.5 h-4.5" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-1 text-xs md:text-sm text-slate-600 leading-relaxed font-semibold border-t border-slate-100 bg-slate-50/50">
                          {item.answer}
                          
                          <div className="mt-3 flex items-center gap-1">
                            <span className="text-[10px] uppercase font-black bg-blue-50 border border-blue-150 px-2 py-0.5 rounded text-indigo-700">
                              Category: {item.category}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          ) : (
            <div className="text-center py-10 bg-white border border-slate-200 rounded-2xl text-slate-400 font-medium">
              No matching questions found or categorized. Try typing in words like 'GST'.
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
