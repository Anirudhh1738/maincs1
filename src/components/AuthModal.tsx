import React, { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Mail, Lock, User, Phone, MapPin, Eye, EyeOff, Loader2, Sparkles, Scale } from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: "login" | "register";
}

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
  "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi", "Puducherry"
];

export default function AuthModal({ isOpen, onClose, initialTab = "login" }: AuthModalProps) {
  const { login, register, resetPassword } = useAuth();
  
  const [activeTab, setActiveTab] = useState<"login" | "register" | "forgot">(initialTab);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Field values
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState("");

  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleClose = () => {
    setEmail("");
    setPassword("");
    setFullName("");
    setPhone("");
    setState("");
    setErrorMsg("");
    setSuccessMsg("");
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setIsSubmitting(true);

    try {
      if (activeTab === "login") {
        if (!email.trim() || !password) {
          throw new Error("Kindly specify both your email and account password.");
        }
        await login(email.trim().toLowerCase(), password);
        handleClose();
      } else if (activeTab === "register") {
        if (!fullName.trim() || !email.trim() || !password || !phone.trim() || !state) {
          throw new Error("Please complete all required fields with accurate information.");
        }
        if (password.length < 6) {
          throw new Error("Password must consist of at least 6 alphanumeric characters.");
        }
        if (!/^[0-9]{10}$/.test(phone.replace(/[\s-+]/g, ""))) {
          throw new Error("Please enter a valid 10-digit mobile phone number.");
        }
        await register(email.trim().toLowerCase(), password, fullName.trim(), phone, state);
        handleClose();
      } else if (activeTab === "forgot") {
        if (!email.trim()) {
          throw new Error("Please enter your registered email address.");
        }
        await resetPassword(email.trim().toLowerCase());
        setSuccessMsg("A secure password registration recovery link was sent to your inbox.");
      }
    } catch (err: any) {
      console.error("Auth action failed:", err);
      setErrorMsg(err.message || "An unexpected security check failed. Please double check values.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="auth-modal-screen-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black cursor-pointer"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden z-10 border border-slate-205"
            id="user-auth-modal-dialog"
          >
            {/* Modal Heading Banner */}
            <div className="bg-[#1b2a47] text-white p-5 flex items-center justify-between border-b border-blue-900">
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-amber-450" />
                <div>
                  <h3 className="font-extrabold text-sm uppercase tracking-widest text-amber-300">
                    {activeTab === "login" && "Client Sign In"}
                    {activeTab === "register" && "Corporate Registration"}
                    {activeTab === "forgot" && "Account Recovery"}
                  </h3>
                  <p className="text-[10px] text-gray-350">Secure CA/CS Compliance Portal Link</p>
                </div>
              </div>
              <button 
                onClick={handleClose}
                className="p-1 rounded-lg hover:bg-slate-800 text-gray-400 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Inner Content Area */}
            <div className="p-6">
              
              {/* Tabs list (when not in Forgot password mode) */}
              {activeTab !== "forgot" && (
                <div className="flex border-b border-slate-100 pb-4 mb-4" id="auth-tab-buttons-wrap">
                  <button
                    onClick={() => { setActiveTab("login"); setErrorMsg(""); setSuccessMsg(""); }}
                    className={`flex-1 text-center pb-2 text-xs uppercase font-extrabold tracking-wider border-b-2 cursor-pointer transition-colors ${activeTab === "login" ? "border-amber-500 text-slate-850" : "border-transparent text-slate-400 hover:text-slate-650"}`}
                  >
                    Login
                  </button>
                  <button
                    onClick={() => { setActiveTab("register"); setErrorMsg(""); setSuccessMsg(""); }}
                    className={`flex-1 text-center pb-2 text-xs uppercase font-extrabold tracking-wider border-b-2 cursor-pointer transition-colors ${activeTab === "register" ? "border-amber-500 text-slate-850" : "border-transparent text-slate-400 hover:text-slate-650"}`}
                  >
                    Register Account
                  </button>
                </div>
              )}

              {/* Error / Success Messages */}
              {errorMsg && (
                <div className="p-3 mb-4 bg-red-50 text-red-700 text-xs font-semibold rounded-xl border border-red-200">
                  {errorMsg}
                </div>
              )}
              {successMsg && (
                <div className="p-3 mb-4 bg-emerald-50 text-emerald-850 text-xs font-bold rounded-xl border border-emerald-250">
                  {successMsg}
                </div>
              )}

              {/* FORM DETAILS */}
              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-medium" id="auth-dialog-credentials-form">
                
                {/* Full name (Register tab only) */}
                {activeTab === "register" && (
                  <div className="space-y-1">
                    <label className="font-extrabold text-slate-700 uppercase block">Full Name *</label>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 text-gray-400 w-4.5 h-4.5" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Anand Sen"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 focus:border-[#1b2a47] outline-none rounded-xl bg-slate-50/50"
                      />
                    </div>
                  </div>
                )}

                {/* Email (Always) */}
                <div className="space-y-1">
                  <label className="font-extrabold text-slate-700 uppercase block">Registered Email Address *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 text-gray-400 w-4.5 h-4.5" />
                    <input
                      type="email"
                      required
                      placeholder="name@organization.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-200 focus:border-[#1b2a47] outline-none rounded-xl bg-slate-50/50"
                    />
                  </div>
                </div>

                {/* Password (Login & Register tabs only) */}
                {activeTab !== "forgot" && (
                  <div className="space-y-1">
                    <label className="font-extrabold text-slate-700 uppercase block">Account Password *</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 text-gray-400 w-4.5 h-4.5" />
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-10 pr-10 py-2 border border-gray-200 focus:border-[#1b2a47] outline-none rounded-xl bg-slate-50/50"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-2.5 text-gray-400 hover:text-slate-600 focus:outline-none"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                )}

                {/* Phone & State grid (Register tab only) */}
                {activeTab === "register" && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-extrabold text-slate-700 uppercase block">10-Digit Mobile *</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-2.5 text-gray-400 w-4.5 h-4.5" />
                        <input
                          type="tel"
                          required
                          placeholder="9999999999"
                          maxLength={12}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full pl-10 pr-4 py-2 border border-gray-200 focus:border-[#1b2a47] outline-none rounded-xl bg-slate-50/50"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="font-extrabold text-slate-700 uppercase block">Operations State *</label>
                      <select
                        required
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-200 focus:border-[#1b2a47] outline-none rounded-xl bg-white text-xs"
                      >
                        <option value="">-- Choose State --</option>
                        {INDIAN_STATES.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {/* Password actions / Back to login triggers */}
                <div className="flex items-center justify-between text-xs pt-1">
                  {activeTab === "login" ? (
                    <button
                      type="button"
                      onClick={() => setActiveTab("forgot")}
                      className="text-[#1b2a47] hover:underline font-bold transition-all cursor-pointer"
                    >
                      Forgot security password?
                    </button>
                  ) : (
                    activeTab === "forgot" && (
                      <button
                        type="button"
                        onClick={() => setActiveTab("login")}
                        className="text-[#1b2a47] hover:underline font-bold transition-all cursor-pointer"
                      >
                        Back to login panel
                      </button>
                    )
                  )}
                </div>

                {/* Submission CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#ea580c] hover:bg-orange-500 text-white font-extrabold py-3 rounded-xl shadow-md transition-all active:scale-98 cursor-pointer flex items-center justify-center gap-2 mt-2 uppercase tracking-wide"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Verifying clearance...</span>
                    </>
                  ) : (
                    <span>
                      {activeTab === "login" && "Sign In Securely"}
                      {activeTab === "register" && "Create Portal Account"}
                      {activeTab === "forgot" && "Send Activation Code"}
                    </span>
                  )}
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[9px] text-gray-400 uppercase tracking-widest pt-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>256-Bit SSL Encrypted Corporate Session</span>
                </div>

              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
