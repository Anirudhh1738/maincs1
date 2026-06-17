import React, { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PhoneCall, X, Check, Loader2, Sparkles, MessageCircle } from "lucide-react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function CallbackWidget() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleCallbackClick = () => {
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setIsSuccess(false);
    setName("");
    setPhone("");
    setService("");
    setErrorMsg("");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !service) {
      setErrorMsg("Please fill out all required fields.");
      return;
    }
    
    // Ensure phone is 10 digits
    if (!/^[0-9]{10}$/.test(phone.replace(/[\s-+]/g, ""))) {
      setErrorMsg("Please enter a valid 10-digit phone number.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      await addDoc(collection(db, "callbacks"), {
        name: name.trim(),
        phone: phone.trim(),
        service: service,
        status: "Pending",
        createdAt: new Date().toISOString()
      });
      setIsSuccess(true);
    } catch (err) {
      console.error("Error submitting callback:", err);
      setErrorMsg("Failed to log callback. Please call us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Floating Vertical Callback trigger Tab on Right Edge */}
      <div 
        id="vertical-request-callback-tab-trigger" 
        className="fixed right-0 top-1/2 -translate-y-1/2 z-30 pointer-events-auto hidden sm:block"
      >
        <button
          onClick={handleCallbackClick}
          className="bg-orange-600 hover:bg-orange-500 text-white font-extrabold text-[11px] uppercase tracking-widest px-3 py-4 rounded-l-2xl shadow-xl flex items-center justify-center gap-1.5 cursor-pointer [writing-mode:vertical-lr] hover:-translate-x-0.5 transition-all text-center select-none border-l border-y border-orange-500"
        >
          <PhoneCall className="w-4 h-4 text-white -rotate-90 shrink-0" />
          <span>Request Callback</span>
        </button>
      </div>

      {/* Mini-button version for mobile screen sizes */}
      <div className="fixed right-4 bottom-28 z-30 sm:hidden">
        <button
          onClick={handleCallbackClick}
          className="bg-orange-600 hover:bg-orange-500 text-white p-3 rounded-full shadow-2xl flex items-center justify-center border border-orange-500"
        >
          <PhoneCall className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Mini Callback interactive Modal Popups */}
      <AnimatePresence>
        {isModalOpen && (
          <div id="callback-popover-stage" className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="fixed inset-0 bg-black cursor-pointer"
            />

            {/* Form Drawer box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden z-10 border border-slate-200"
            >
              <div className="bg-[#1b2a47] text-white p-4 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-amber-300 font-bold text-xs uppercase tracking-wider">
                  <PhoneCall className="w-4 h-4 shrink-0" />
                  <span>Request Instant Callback</span>
                </div>
                <button 
                  onClick={handleClose}
                  className="p-1 rounded hover:bg-slate-850 text-gray-400"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>

              <div className="p-5">
                {isSuccess ? (
                  <div className="text-center py-6 space-y-3">
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto">
                      <Check className="w-6 h-6" />
                    </div>
                    <h4 className="text-md font-bold text-slate-800">Callback Registered!</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      We've logged your request. A CA/CS compliance advisor is reviewing it and will phone you back in 5-15 mins.
                    </p>
                    <button
                      onClick={handleClose}
                      className="mt-4 bg-[#1b2a47] text-white font-bold text-xs px-4 py-2 rounded-lg"
                    >
                      OK, Thank you
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                    {errorMsg && (
                      <div className="p-2.5 bg-red-50 text-red-700 font-semibold rounded-lg border border-red-200">
                        {errorMsg}
                      </div>
                    )}

                    <div className="space-y-1">
                      <span className="font-extrabold text-slate-700 uppercase block">Name *</span>
                      <input
                        type="text"
                        required
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl outline-none focus:ring-1 focus:ring-[#1b2a47] bg-slate-50/50"
                      />
                    </div>

                    <div className="space-y-1">
                      <span className="font-extrabold text-slate-700 uppercase block">Phone Number *</span>
                      <input
                        type="tel"
                        required
                        placeholder="10-digit number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        maxLength={12}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl outline-none focus:ring-1 focus:ring-[#1b2a47] bg-slate-50/50"
                      />
                    </div>

                    <div className="space-y-1">
                      <span className="font-extrabold text-slate-700 uppercase block">Required Registry *</span>
                      <select
                        required
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl outline-none focus:ring-1 focus:ring-[#1b2a47] bg-white bg-opacity-100"
                      >
                        <option value="">-- Choose Services --</option>
                        <option value="Trademark Filing">Trademark Filing</option>
                        <option value="Company Incorporation">Company Incorporation</option>
                        <option value="GST Registrations">GST Registrations</option>
                        <option value="Food FSSAI License">Food FSSAI License</option>
                        <option value="Import Export Code">Import Export Code</option>
                        <option value="ISO Standards">ISO Standards</option>
                        <option value="Dispute ODR Filing">Dispute ODR Filing</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#ea580c] hover:bg-orange-500 text-white font-extrabold py-2.5 rounded-xl uppercase tracking-wider text-[11px] shrink-0 transition-all cursor-pointer flex items-center justify-center gap-1"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Queueing...</span>
                        </>
                      ) : (
                        <span>Call Me Back</span>
                      )}
                    </button>

                    <div className="flex items-center justify-center gap-1 text-[9px] text-gray-400 capitalize">
                      <Sparkles className="w-3 h-3 text-amber-500" />
                      <span>Average response time: 7 minutes</span>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
