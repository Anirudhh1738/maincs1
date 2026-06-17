import React, { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, User, Phone, MapPin, Loader2, Sparkles, LogOut, CheckCircle, ShieldCheck, LayoutDashboard } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { ServiceRequest } from "../types";

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAdmin?: () => void;
}

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
  "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi", "Puducherry"
];

export default function UserProfileModal({ isOpen, onClose, onOpenAdmin }: UserProfileModalProps) {
  const { user, profile, updateUserProfile, logout } = useAuth();
  
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>([]);

  // Hydrate fields upon profile load
  useEffect(() => {
    if (profile) {
      setFullName(profile.displayName || "");
      setPhone(profile.phoneNumber || "");
      setState(profile.state || "");
    }
  }, [profile, isOpen]);

  // Load client's corporate filings
  useEffect(() => {
    async function loadRequests() {
      if (!user) return;
      try {
        const q = query(collection(db, "serviceRequests"), where("userId", "==", user.uid));
        const snap = await getDocs(q);
        const reqs = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as ServiceRequest));
        setServiceRequests(reqs);
      } catch (err) {
        console.warn("Filing loading error:", err);
      }
    }
    loadRequests();
  }, [user, isOpen]);

  const handleUpdateProfile = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      if (!fullName.trim() || !phone.trim() || !state) {
        throw new Error("Please complete all fields with valid information.");
      }
      if (!/^[0-9]{10}$/.test(phone.replace(/[\s-+]/g, ""))) {
        throw new Error("Kindly enter a valid 10-digit mobile number.");
      }
      await updateUserProfile(fullName.trim(), phone.trim(), state);
      setSuccessMsg("Your administrative profile was updated successfully.");
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to update corporate profile. Try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSignOut = () => {
    logout();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="user-profile-stage-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black cursor-pointer"
          />

          {/* Profile card box */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden z-10 border border-slate-200 flex flex-col md:flex-row max-h-[90vh]"
          >
            {/* Left side column: Profile Summary */}
            <div className="md:w-5/12 bg-radial from-slate-900 to-[#1b2a47] p-6 text-white flex flex-col justify-between border-r border-[#1b2a47]">
              <div className="space-y-6">
                <span className="text-[9px] bg-emerald-600 text-white font-extrabold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
                  Account Dashboard
                </span>

                <div className="space-y-2">
                  <h4 className="text-xl font-bold tracking-tight">{profile?.displayName || "Loading Client..."}</h4>
                  <p className="text-gray-400 text-xs font-semibold">{profile?.email}</p>
                </div>

                <div className="space-y-3.5 text-xs text-slate-300 font-semibold pt-4 border-t border-slate-700/60">
                  <div>
                    <span className="text-[10px] text-amber-400 block font-bold uppercase">Assigned Authority</span>
                    <span className="capitalize">{profile?.role || "client"} account</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-amber-400 block font-bold uppercase">Member Since</span>
                    <span>{profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : "Active Sessions"}</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-700/60 space-y-3">
                {profile?.role === "admin" && onOpenAdmin && (
                  <button
                    onClick={() => {
                      onOpenAdmin();
                      onClose();
                    }}
                    className="flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors font-bold text-xs uppercase tracking-wider cursor-pointer w-full text-left"
                  >
                    <LayoutDashboard className="w-4.5 h-4.5" />
                    <span>Open Admin Dashboard</span>
                  </button>
                )}
                
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors font-bold text-xs uppercase tracking-wider cursor-pointer w-full text-left"
                >
                  <LogOut className="w-4.5 h-4.5" />
                  <span>Logout Session</span>
                </button>
              </div>
            </div>

            {/* Right side column: Update Fields & Filings list */}
            <div className="md:w-7/12 p-6 overflow-y-auto max-h-[90vh] md:max-h-[600px] space-y-6 text-xs">
              <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                <h4 className="font-extrabold text-sm uppercase text-slate-800">Update Profile Details</h4>
                <button 
                  onClick={onClose}
                  className="p-1 rounded hover:bg-slate-50 border border-slate-205 text-gray-500 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Status responses */}
              {successMsg && (
                <div className="p-3 bg-emerald-50 text-emerald-800 font-bold rounded-xl border border-emerald-200">
                  {successMsg}
                </div>
              )}
              {errorMsg && (
                <div className="p-3 bg-red-50 text-red-700 font-semibold rounded-xl border border-red-200">
                  {errorMsg}
                </div>
              )}

              {/* Form editing */}
              <form onSubmit={handleUpdateProfile} className="space-y-4">
                
                <div className="space-y-1">
                  <span className="font-extrabold text-slate-705 uppercase block">Full Name *</span>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 text-gray-450 w-4 h-4" />
                    <input
                      type="text"
                      required
                      placeholder="Anand Kumar"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl outline-none focus:ring-1 focus:ring-[#1b2a47] bg-slate-50/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <span className="font-extrabold text-slate-705 uppercase block">Mobile Phone *</span>
                    <div className="relative">
                      <Phone className="absolute left-3 top-2.5 text-gray-450 w-4 h-4" />
                      <input
                        type="tel"
                        required
                        placeholder="10-digit number"
                        maxLength={12}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl outline-none focus:ring-1 focus:ring-[#1b2a47] bg-slate-50/20"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="font-extrabold text-slate-710 uppercase block">State Location *</span>
                    <select
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl outline-none focus:ring-1 focus:ring-[#1b2a47] bg-white text-xs"
                    >
                      <option value="">-- Choose State --</option>
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="bg-emerald-750 bg-emerald-700 hover:bg-emerald-600 font-extrabold text-white px-5 py-2.5 rounded-xl cursor-pointer shadow transition-all flex items-center gap-1.5"
                  id="profile-apply-changes-button"
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving revisions...</span>
                    </>
                  ) : (
                    <span>Save Profile Changes</span>
                  )}
                </button>
              </form>

              {/* Active Corporate Filings list */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <h5 className="font-extrabold text-slate-800 uppercase tracking-wider block">My Registered Filings</h5>
                
                {serviceRequests.length > 0 ? (
                  <div className="space-y-2">
                    {serviceRequests.map((req) => (
                      <div 
                        key={req.id}
                        className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between"
                      >
                        <div>
                          <span className="font-bold text-slate-800 block text-xs">{req.service}</span>
                          <span className="text-[10px] text-gray-400 font-semibold uppercase">Applied {new Date(req.createdAt).toLocaleDateString()}</span>
                        </div>

                        <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded ${
                          req.status === "Approved" || req.status === "Completed" ? "bg-emerald-100 text-emerald-800" :
                          req.status === "In Progress" ? "bg-blue-100 text-blue-800" : "bg-amber-100 text-amber-800"
                        }`}>
                          {req.status}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400 italic font-medium">You don't have any active filings registered at this moment. You can submit documents via any "Register Now" or "Click Here" link.</p>
                )}
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
