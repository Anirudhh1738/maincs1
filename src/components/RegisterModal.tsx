import React, { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, CheckCircle2, ShieldCheck, Mail, Phone, User, Landmark, Loader2 } from "lucide-react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedServicePreset?: string;
}

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
  "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi", "Puducherry"
];

const LEGAL_SERVICES = [
  "Trademark Registration",
  "Trademark Renewal",
  "Trademark Objection",
  "Copyright Registration",
  "Private Limited Company Incorporation",
  "LLP Registration",
  "One Person Company (OPC)",
  "Business Registration License",
  "ISO Certificate Standards",
  "FSSAI Food License Registration",
  "FSSAI Renewal & Modification",
  "Import Export Code (IEC)",
  "GST Registration",
  "GST Return Filing",
  "Annual Corporate Compliance",
  "Bookkeeping & Accounting",
  "PF & ESIC Payroll setup",
  "Consumer Dispute (ODR)",
  "Other Legal Dispute Resolution"
];

export default function RegisterModal({ isOpen, onClose, selectedServicePreset }: RegisterModalProps) {
  const { user } = useAuth();
  
  // Form states
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [state, setState] = useState("");
  const [service, setService] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(true);

  // Status states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Validation States
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (selectedServicePreset) {
      setService(selectedServicePreset);
    }
  }, [selectedServicePreset, isOpen]);

  // Handle Close & Reset
  const handleClose = () => {
    setFullName("");
    setEmail("");
    setMobile("");
    setState("");
    setService("");
    setTermsAccepted(true);
    setValidationErrors({});
    setErrorMsg("");
    setIsSuccess(false);
    onClose();
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!fullName.trim()) errors.fullName = "Full Name is required";
    if (!email.trim()) {
      errors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = "Please enter a valid email address";
    }
    if (!mobile.trim()) {
      errors.mobile = "Mobile number is required";
    } else if (!/^[0-9]{10}$/.test(mobile.replace(/[\s-+]/g, ""))) {
      errors.mobile = "Please enter a valid 10-digit mobile number";
    }
    if (!state) errors.state = "Please select your state";
    if (!service) errors.service = "Please select a service";
    if (!termsAccepted) errors.terms = "You must accept the terms & privacy policy";

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      // Save service request to Firestore
      const requestData = {
        userId: user ? user.uid : "anonymous",
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        mobile: mobile.trim(),
        state: state,
        service: service,
        createdAt: new Date().toISOString(),
        status: "Pending",
        notes: "Submitted via online registration modal."
      };

      await addDoc(collection(db, "serviceRequests"), requestData);
      
      // Submit callback tracker
      setIsSuccess(true);
    } catch (err: any) {
      console.error("Error saving request:", err);
      setErrorMsg("Failed to submit request. Please try again or call support.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="register-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop Mask */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden z-10 border border-slate-200"
            id="registration-apply-form-modal"
          >
            {/* Modal Heading Banner */}
            <div className="bg-[#1b2a47] text-white p-5 flex items-center justify-between border-b border-blue-900">
              <div className="flex items-center gap-2">
                <Landmark className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="font-extrabold text-lg tracking-tight">Legal Services Registry</h3>
                  <p className="text-xs text-amber-300 font-semibold">Government Approved Fast-track Filing</p>
                </div>
              </div>
              <button 
                onClick={handleClose}
                className="p-1 rounded-lg hover:bg-slate-800 border border-slate-700 text-gray-350 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="p-6">
              {isSuccess ? (
                /* Success Layout */
                <div id="registration-success-banner" className="py-8 text-center space-y-4">
                  <div className="mx-auto w-16 h-16 bg-emerald-100/70 border border-emerald-400 rounded-full flex items-center justify-center text-emerald-600 animate-bounce">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-xl font-black text-slate-800">Application Submitted!</h4>
                  <p className="text-slate-600 text-sm max-w-sm mx-auto leading-relaxed">
                    Thank you <span className="font-bold text-slate-800">{fullName}</span>. One of our legal compliance experts will review your request and call you back shortly on <span className="font-bold text-slate-800">{mobile}</span>.
                  </p>
                  
                  <div className="bg-slate-50 border border-slate-150 p-4 rounded-xl text-xs space-y-1 max-w-sm mx-auto text-left">
                    <span className="font-bold text-slate-700 uppercase block tracking-wider pb-0.5">Filing Summary:</span>
                    <div><span className="text-slate-500">Selected Registry:</span> <span className="font-semibold text-slate-800">{service}</span></div>
                    <div><span className="text-slate-500">Contact Email:</span> <span className="font-semibold text-slate-800">{email}</span></div>
                    <div><span className="text-slate-500">Operations State:</span> <span className="font-semibold text-slate-800">{state}</span></div>
                  </div>

                  <button
                    onClick={handleClose}
                    className="mt-6 bg-[#1b2a47] hover:bg-indigo-950 text-white font-bold px-6 py-2.5 rounded-lg text-sm transition-all shadow-md cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              ) : (
                /* Form Layout */
                <form onSubmit={handleSubmit} className="space-y-4" id="legal-service-request-form">
                  {errorMsg && (
                    <div className="p-3 bg-red-50 text-red-700 text-xs font-semibold rounded-lg border border-red-200">
                      {errorMsg}
                    </div>
                  )}

                  {/* Full Name */}
                  <div className="space-y-1">
                    <label className="text-xs font-extrabold text-slate-700 uppercase block">Full Name *</label>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 text-gray-400 w-4.5 h-4.5" />
                      <input
                        type="text"
                        placeholder="e.g. Rahul Sharma"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className={`w-full pl-10 pr-4 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-[#1b2a47] outline-none transition-all ${validationErrors.fullName ? 'border-red-500 bg-red-50/20' : 'border-gray-200'}`}
                      />
                    </div>
                    {validationErrors.fullName && <span className="text-red-500 text-[10px] uppercase font-bold">{validationErrors.fullName}</span>}
                  </div>

                  {/* Contact Email & Mobile in Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div className="space-y-1">
                      <label className="text-xs font-extrabold text-slate-700 uppercase block">Email Address *</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-2.5 text-gray-400 w-4.5 h-4.5" />
                        <input
                          type="email"
                          placeholder="name@company.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={`w-full pl-10 pr-4 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-[#1b2a47] outline-none transition-all ${validationErrors.email ? 'border-red-500 bg-red-50/20' : 'border-gray-200'}`}
                        />
                      </div>
                      {validationErrors.email && <span className="text-red-500 text-[10px] uppercase font-bold">{validationErrors.email}</span>}
                    </div>

                    {/* Mobile */}
                    <div className="space-y-1">
                      <label className="text-xs font-extrabold text-slate-700 uppercase block">Mobile Number *</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-2.5 text-gray-400 w-4.5 h-4.5" />
                        <input
                          type="tel"
                          placeholder="10-digit number"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          maxLength={15}
                          className={`w-full pl-10 pr-4 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-[#1b2a47] outline-none transition-all ${validationErrors.mobile ? 'border-red-500 bg-red-50/20' : 'border-gray-200'}`}
                        />
                      </div>
                      {validationErrors.mobile && <span className="text-red-500 text-[10px] uppercase font-bold">{validationErrors.mobile}</span>}
                    </div>
                  </div>

                  {/* State Dropdown & Service Selector Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* State */}
                    <div className="space-y-1">
                      <label className="text-xs font-extrabold text-slate-700 uppercase block">Operations State *</label>
                      <select
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className={`w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-[#1b2a47] outline-none bg-white transition-all ${validationErrors.state ? 'border-red-500 bg-red-50/20' : 'border-gray-200'}`}
                      >
                        <option value="">-- Select State --</option>
                        {INDIAN_STATES.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                      {validationErrors.state && <span className="text-red-500 text-[10px] uppercase font-bold">{validationErrors.state}</span>}
                    </div>

                    {/* Service */}
                    <div className="space-y-1">
                      <label className="text-xs font-extrabold text-slate-700 uppercase block">Required Service *</label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className={`w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-[#1b2a47] outline-none bg-white transition-all ${validationErrors.service ? 'border-red-500 bg-red-50/20' : 'border-gray-200'}`}
                      >
                        <option value="">-- Select Service --</option>
                        {LEGAL_SERVICES.map((srv) => (
                          <option key={srv} value={srv}>{srv}</option>
                        ))}
                      </select>
                      {validationErrors.service && <span className="text-red-500 text-[10px] uppercase font-bold">{validationErrors.service}</span>}
                    </div>
                  </div>

                  {/* Terms Checkbox */}
                  <div className="pt-2">
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={termsAccepted}
                        onChange={(e) => setTermsAccepted(e.target.checked)}
                        className="mt-1 accent-[#1b2a47] rounded cursor-pointer"
                      />
                      <span className="text-xs text-gray-500 font-medium">
                        I authorize Online Legal India to contact me via phone call, SMS, or WhatsApp. I agree to the <span className="text-indigo-900 underline">Terms of Use</span> and <span className="text-indigo-900 underline">Privacy Policy</span>.
                      </span>
                    </label>
                    {validationErrors.terms && <p className="text-red-500 text-[10px] uppercase font-bold mt-1">{validationErrors.terms}</p>}
                  </div>

                  {/* Apply Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#ea580c] hover:bg-orange-500 text-white font-extrabold py-3.5 rounded-xl shadow-md transition-all active:scale-98 cursor-pointer flex items-center justify-center gap-2 mt-4"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Filing Application...</span>
                      </>
                    ) : (
                      <span>Apply For Registration Now</span>
                    )}
                  </button>

                  {/* Bottom trust statement */}
                  <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-400 uppercase tracking-wide pt-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>256-bit Encrypted Government Registration Desk</span>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
