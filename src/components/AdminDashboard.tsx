import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, Users, ClipboardList, PhoneCall, Star, HelpCircle, 
  CheckCircle, Clock, Trash, AlertTriangle, ShieldCheck, Mail, Edit, Plus, Eye, CheckSquare, Loader2 
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { 
  collection, query, getDocs, updateDoc, doc, deleteDoc, addDoc, onSnapshot, where, orderBy 
} from "firebase/firestore";
import { db } from "../firebase";
import { UserProfile, ServiceRequest, CallbackSubmission, Testimonial } from "../types";

export default function AdminDashboard({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { profile } = useAuth();
  
  // Guard check: strictly enforce Role-Based Access Control
  if (profile?.role !== "admin") {
    return null;
  }

  // Active grid menu tab
  const [activeTab, setActiveTab] = useState<"filings" | "callbacks" | "users" | "testimonials" | "faqs">("filings");

  // Real-time states
  const [filings, setFilings] = useState<ServiceRequest[]>([]);
  const [callbacks, setCallbacks] = useState<CallbackSubmission[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  
  // Dynamic FAQ editing state (stored in local database state)
  const [faqList, setFaqList] = useState<any[]>([]);
  const [newFaqQ, setNewFaqQ] = useState("");
  const [newFaqA, setNewFaqA] = useState("");
  const [newFaqCat, setNewFaqCat] = useState("Incorporation");

  // Loading metrics
  const [loading, setLoading] = useState(true);

  // Load and listen to all collections
  useEffect(() => {
    if (!isOpen) return;

    setLoading(true);

    // 1. Filings
    const unscFilings = onSnapshot(query(collection(db, "serviceRequests"), orderBy("createdAt", "desc")), (snap) => {
      setFilings(snap.docs.map(d => ({ id: d.id, ...d.data() }) as ServiceRequest));
    });

    // 2. Callbacks
    const unscCallbacks = onSnapshot(query(collection(db, "callbacks"), orderBy("createdAt", "desc")), (snap) => {
      setCallbacks(snap.docs.map(d => ({ id: d.id, ...d.data() }) as unknown as CallbackSubmission));
    });

    // 3. User profiles
    const unscUsers = onSnapshot(collection(db, "users"), (snap) => {
      setUsers(snap.docs.map(d => ({ uid: d.id, ...d.data() }) as any));
    });

    // 4. Testimonials
    const unscTestimonials = onSnapshot(query(collection(db, "testimonials"), orderBy("createdAt", "desc")), (snap) => {
      setTestimonials(snap.docs.map(d => ({ id: d.id, ...d.data() }) as Testimonial));
    });

    // 5. Dynamic FAQs collection
    const unscFaqs = onSnapshot(collection(db, "faq"), (snap) => {
      setFaqList(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });

    return () => {
      unscFilings();
      unscCallbacks();
      unscUsers();
      unscTestimonials();
      unscFaqs();
    };
  }, [isOpen]);

  // Actions: Update Service filing status
  const handleUpdateFilingStatus = async (id: string, newStatus: string) => {
    try {
      const ref = doc(db, "serviceRequests", id);
      await updateDoc(ref, { status: newStatus });
    } catch (err) {
      console.error("Failed to update filing status:", err);
    }
  };

  // Actions: Toggle callback lead status
  const handleUpdateCallbackStatus = async (id: string, newStatus: string) => {
    try {
      const ref = doc(db, "callbacks", id);
      await updateDoc(ref, { status: newStatus });
    } catch (err) {
      console.error("Failed to update callback lead", err);
    }
  };

  // Actions: Update user structural role (admin/client)
  const handleUpdateUserRole = async (uid: string, newRole: string) => {
    try {
      const ref = doc(db, "users", uid);
      await updateDoc(ref, { role: newRole });
    } catch (err) {
      console.error("Failed to adjust access level role", err);
    }
  };

  // Actions: Approve/unapprove customer testimonial quotes
  const handleToggleTestimonialApproved = async (id: string, currentApproved: boolean) => {
    try {
      const ref = doc(db, "testimonials", id);
      await updateDoc(ref, { approved: !currentApproved });
    } catch (err) {
      console.error("Error setting review status:", err);
    }
  };

  // Actions: Delete testimonials
  const handleDeleteTestimonial = async (id: string) => {
    try {
      await deleteDoc(doc(db, "testimonials", id));
    } catch (err) {
      console.error("Error deleting testimonial review:", err);
    }
  };

  // Actions: Create new FAQ content item in catalog
  const handleCreateFAQ = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaqQ.trim() || !newFaqA.trim()) return;

    try {
      await addDoc(collection(db, "faq"), {
        question: newFaqQ.trim(),
        answer: newFaqA.trim(),
        category: newFaqCat,
        createdAt: new Date().toISOString()
      });
      setNewFaqQ("");
      setNewFaqA("");
    } catch (err) {
      console.error("Unable to add new catalog FAQ:", err);
    }
  };

  // Actions: Delete dynamic FAQ catalog item
  const handleDeleteFaq = async (id: string) => {
    try {
      await deleteDoc(doc(db, "faq", id));
    } catch (err) {
      console.error("Faq delete failed:", err);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="admin-dashboard-full-stage" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop screen grey out effect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0f172a] cursor-pointer"
          />

          {/* Core Panel Content */}
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 20 }}
            className="relative w-full max-w-5xl h-[85vh] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden z-10 border border-slate-205"
            id="admin-dashboard-root-panel"
          >
            {/* Top header strip menu */}
            <div className="bg-[#1b2a47] text-white p-5 flex items-center justify-between border-b border-blue-900 shrink-0">
              <div className="flex items-center gap-3">
                <div className="bg-amber-500 p-2 rounded-xl text-slate-800">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm md:text-base uppercase tracking-widest text-amber-300">
                    Administrative Command Center
                  </h3>
                  <p className="text-[10px] text-gray-350 font-bold uppercase tracking-wide">
                    Internal Official Desk • CA / CS Regulatory Filing Approvals
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[9px] bg-red-600 text-white font-extrabold px-3 py-1 rounded uppercase tracking-wide hidden sm:inline-block">
                  Level: {profile?.role} Auth Level
                </span>
                <button 
                  onClick={onClose}
                  className="p-1 rounded-lg hover:bg-slate-800 text-gray-400 cursor-pointer"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>

            {/* Inner Dashboard Layout: Columns */}
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
              
              {/* Sidebar selections */}
              <div className="md:w-64 bg-slate-50 border-r border-slate-200 p-4 space-y-2 flex md:flex-col overflow-x-auto md:overflow-x-visible shrink-0">
                <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block pb-1 hidden md:block">
                  Control Modules
                </span>

                <button
                  onClick={() => setActiveTab("filings")}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl font-bold text-xs uppercase flex items-center gap-2 transition-all cursor-pointer ${activeTab === "filings" ? "bg-[#1b2a47] text-amber-300" : "hover:bg-slate-200 text-slate-600"}`}
                >
                  <ClipboardList className="w-4 h-4" />
                  <span>Service Filings ({filings.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab("callbacks")}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl font-bold text-xs uppercase flex items-center gap-2 transition-all cursor-pointer ${activeTab === "callbacks" ? "bg-[#1b2a47] text-amber-300" : "hover:bg-slate-200 text-slate-600"}`}
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Callback Leads ({callbacks.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab("users")}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl font-bold text-xs uppercase flex items-center gap-2 transition-all cursor-pointer ${activeTab === "users" ? "bg-[#1b2a47] text-amber-300" : "hover:bg-slate-200 text-slate-600"}`}
                >
                  <Users className="w-4 h-4" />
                  <span>User Registrations ({users.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab("testimonials")}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl font-bold text-xs uppercase flex items-center gap-2 transition-all cursor-pointer ${activeTab === "testimonials" ? "bg-[#1b2a47] text-amber-300" : "hover:bg-slate-200 text-slate-600"}`}
                >
                  <Star className="w-4 h-4 animate-pulse" />
                  <span>Testimonials Review ({testimonials.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab("faqs")}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl font-bold text-xs uppercase flex items-center gap-2 transition-all cursor-pointer ${activeTab === "faqs" ? "bg-[#1b2a47] text-amber-300" : "hover:bg-slate-200 text-slate-600"}`}
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>Dynamic FAQs Catalog</span>
                </button>
              </div>

              {/* Main Content Workspace viewport */}
              <div className="flex-1 p-6 overflow-y-auto bg-slate-100/50 text-xs">
                {loading && (
                  <div className="flex flex-col items-center justify-center h-full py-16 space-y-2">
                    <Loader2 className="w-8 h-8 text-indigo-900 animate-spin" />
                    <span className="font-bold text-slate-500">Decrypting compliance registries...</span>
                  </div>
                )}

                {!loading && (
                  <>
                    {/* T1. SERVICE FILINGS VIEW (Approval Desk) */}
                    {activeTab === "filings" && (
                      <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                          <div>
                            <h4 className="font-extrabold text-sm uppercase text-[#1b2a47]">Filing Approvals Workflow</h4>
                            <p className="text-[10px] text-gray-400 font-semibold uppercase">Manage client uploaded documents and transition registration statuses.</p>
                          </div>
                          <span className="bg-amber-100 text-amber-900 px-3 py-1 rounded text-[10px] font-black uppercase">
                            Total Applications: {filings.length}
                          </span>
                        </div>

                        {filings.length === 0 ? (
                          <p className="text-gray-400 italic font-medium py-10 text-center">No service application filing requests found in database.</p>
                        ) : (
                          <div className="space-y-3">
                            {filings.map((fl) => (
                              <div key={fl.id} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-3">
                                <div className="flex flex-wrap justify-between items-start gap-2">
                                  <div>
                                    <h5 className="font-black text-slate-800 text-sm">{fl.service}</h5>
                                    <span className="text-[10px] text-gray-400 block font-semibold uppercase">Submitted {new Date(fl.createdAt).toLocaleString()}</span>
                                  </div>

                                  <div className="flex items-center gap-2">
                                    <span className={`text-[9px] font-extrabold px-2.5 py-0.5 rounded uppercase tracking-wider ${
                                      fl.status === "Approved" || fl.status === "Completed" ? "bg-emerald-100 text-emerald-800" :
                                      fl.status === "In Progress" ? "bg-amber-100 text-amber-800" : "bg-red-100 text-red-800"
                                    }`}>
                                      {fl.status}
                                    </span>
                                  </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 border-t border-slate-100 pt-3">
                                  <div>
                                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Applicant Profile</span>
                                    <span className="font-bold text-slate-700">{fl.userName}</span>
                                    <span className="text-[10px] text-slate-500 block">{fl.userEmail}</span>
                                  </div>

                                  <div>
                                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Uploaded Document Links</span>
                                    <div className="space-y-1 pt-1">
                                      <p className="font-semibold text-[#1b2a47] flex items-center gap-1">
                                        <CheckSquare className="w-3.5 h-3.5 text-emerald-500" /> PAN: {fl.panNumber || "Provided"}
                                      </p>
                                      <p className="font-semibold text-[#1b2a47] flex items-center gap-1">
                                        <CheckSquare className="w-3.5 h-3.5 text-emerald-500" /> Aadhaar: {fl.aadhaarNumber || "Provided"}
                                      </p>
                                    </div>
                                  </div>

                                  {/* Administrative state transition CTA actions */}
                                  <div className="flex flex-col items-start gap-1 justify-center">
                                    <span className="text-[10px] uppercase font-bold text-slate-400 block pb-1">Review Transition</span>
                                    <div className="flex flex-wrap gap-1">
                                      {["In Progress", "Approved", "Completed"].map((status) => (
                                        <button
                                          key={status}
                                          onClick={() => handleUpdateFilingStatus(fl.id!, status)}
                                          className={`px-2 py-1 rounded text-[9px] font-extrabold uppercase transition-all tracking-wide cursor-pointer ${fl.status === status ? 'bg-[#1b2a47] text-amber-300' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                                        >
                                          {status}
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* T2. CALLBACK LEADS MANAGER */}
                    {activeTab === "callbacks" && (
                      <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                          <div>
                            <h4 className="font-extrabold text-sm uppercase text-[#1b2a47]">Compliance Hotline Callback Leads</h4>
                            <p className="text-[10px] text-gray-400 font-semibold uppercase">Real-time caller queue. Reach out to prospective directory sign-ups.</p>
                          </div>
                          <span className="bg-amber-100 text-amber-900 px-3 py-1 rounded text-[10px] font-black uppercase">
                            Leads Queue: {callbacks.length}
                          </span>
                        </div>

                        {callbacks.length === 0 ? (
                          <p className="text-gray-400 italic font-medium py-10 text-center">No callback requests filed yet.</p>
                        ) : (
                          <div className="space-y-2">
                            {callbacks.map((cb) => (
                              <div key={cb.id} className="bg-white border border-slate-200 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 shadow-sm">
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <h5 className="font-black text-slate-800 text-sm">{cb.name}</h5>
                                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-tight">({cb.service || "General Advisory"})</span>
                                  </div>
                                  <div className="text-[11px] font-bold text-[#1b2a47] flex items-center gap-1.5">
                                    <span>Phone: <a href={`tel:${cb.phone}`} className="underline text-orange-600">{cb.phone}</a></span>
                                    <span>•</span>
                                    <span className="text-gray-400 text-[10px] font-semibold">{new Date(cb.createdAt).toLocaleString()}</span>
                                  </div>
                                </div>

                                <div className="flex items-center gap-1">
                                  {["Pending", "Resolved"].map((status) => (
                                    <button
                                      key={status}
                                      onClick={() => handleUpdateCallbackStatus(cb.id!, status)}
                                      className={`px-3 py-1 rounded text-[9px] font-extrabold uppercase transition-all tracking-wider cursor-pointer ${cb.status === status ? 'bg-emerald-600 text-white shadow' : 'bg-slate-100 text-slate-650 hover:bg-slate-200'}`}
                                    >
                                      {status === "Resolved" ? "Mark Contacted" : "Keep Pending"}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* T3. USER ROLES DELEGATION PANEL */}
                    {activeTab === "users" && (
                      <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                          <div>
                            <h4 className="font-extrabold text-sm uppercase text-[#1b2a47]">User Registrations Directory</h4>
                            <p className="text-[10px] text-gray-400 font-semibold uppercase">Manage corporate accounts and assign specialist CS / Attorney privileges.</p>
                          </div>
                        </div>

                        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                          <table className="w-full text-left text-xs font-medium">
                            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200 uppercase font-black tracking-wider text-[9px] block/row">
                              <tr>
                                <th className="p-3">User / Org Name</th>
                                <th className="p-3">Email Address</th>
                                <th className="p-3">State</th>
                                <th className="p-3 text-center">Security Access</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {users.map((us) => (
                                <tr key={us.id} className="hover:bg-slate-50/50">
                                  <td className="p-3 font-bold text-slate-800">{us.displayName}</td>
                                  <td className="p-3 text-slate-600">{us.email}</td>
                                  <td className="p-3 font-semibold text-slate-500">{us.state || "Not Specified"}</td>
                                  <td className="p-3 flex items-center justify-center gap-1">
                                    {["client", "admin"].map((role) => (
                                      <button
                                        key={role}
                                        onClick={() => handleUpdateUserRole(us.uid, role)}
                                        className={`px-2.5 py-0.5 rounded text-[9px] uppercase font-bold cursor-pointer transition-all ${us.role === role ? 'bg-[#1b2a47] text-amber-300 shadow' : 'bg-slate-100 text-slate-550 hover:bg-slate-200'}`}
                                      >
                                        {role}
                                      </button>
                                    ))}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {/* T4. TESTIMONIAL APPROVAL DRIVER */}
                    {activeTab === "testimonials" && (
                      <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                          <div>
                            <h4 className="font-extrabold text-sm uppercase text-[#1b2a47]">Testimonial Review Desk</h4>
                            <p className="text-[10px] text-gray-400 font-semibold uppercase">Moderate user-submitted ratings & testimonials before publishing.</p>
                          </div>
                        </div>

                        {testimonials.length === 0 ? (
                          <p className="text-gray-400 italic font-medium py-10 text-center">No client testimonials left yet.</p>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {testimonials.map((test) => (
                              <div key={test.id} className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm space-y-3 flex flex-col justify-between">
                                <div className="space-y-2">
                                  <div className="flex justify-between items-start">
                                    <div>
                                      <span className="font-extrabold text-slate-800 block text-xs">{test.authorName}</span>
                                      <span className="text-[9px] text-[#ea580c] uppercase font-bold">{test.company} • Rated {test.rating}★</span>
                                    </div>
                                    <span className={`text-[9.5px] font-black uppercase px-2 py-0.5 rounded ${
                                      test.approved ? "bg-emerald-100 text-emerald-850" : "bg-amber-100 text-amber-900"
                                    }`}>
                                      {test.approved ? "Approved" : "Mod Pending"}
                                    </span>
                                  </div>
                                  <p className="italic text-slate-600 font-medium leading-relaxed">"{test.quote}"</p>
                                </div>

                                <div className="flex justify-between items-center border-t border-slate-100 pt-3">
                                  <button
                                    onClick={() => handleToggleTestimonialApproved(test.id!, test.approved)}
                                    className={`px-3 py-1 rounded text-[9.5px] font-bold uppercase cursor-pointer ${test.approved ? "bg-amber-500 text-slate-950" : "bg-emerald-600 text-white"}`}
                                  >
                                    {test.approved ? "Reject/Unapprove" : "Approve Quote"}
                                  </button>

                                  <button
                                    onClick={() => handleDeleteTestimonial(test.id!)}
                                    className="p-1 px-2.5 rounded bg-red-50 hover:bg-red-100 text-red-600 font-extrabold uppercase text-[9px] flex items-center gap-1 cursor-pointer"
                                  >
                                    <Trash className="w-3.5 h-3.5" />
                                    <span>Delete</span>
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* T5. DYNAMIC FAQS CATALOG CREATION */}
                    {activeTab === "faqs" && (
                      <div className="space-y-6">
                        <div className="border-b border-slate-200 pb-3">
                          <h4 className="font-extrabold text-sm uppercase text-[#1b2a47]">Dynamic FAQ Builder</h4>
                          <p className="text-[10px] text-gray-400 font-semibold uppercase">Instruct user-facing system responses dynamically in real time.</p>
                        </div>

                        {/* Register FAQ form */}
                        <form onSubmit={handleCreateFAQ} className="bg-white border border-slate-200 p-4 rounded-xl space-y-4">
                          <h5 className="font-extrabold uppercase text-slate-700 text-xs">Register New Question Answer Bundle</h5>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <span className="font-bold text-slate-600 block">Question Title *</span>
                              <input
                                type="text"
                                required
                                placeholder="e.g. Can I change my corporate name after filings?"
                                value={newFaqQ}
                                onChange={(e) => setNewFaqQ(e.target.value)}
                                className="w-full px-3 py-1.5 border border-slate-200 rounded-xl"
                              />
                            </div>

                            <div className="space-y-1">
                              <span className="font-bold text-slate-600 block">Category *</span>
                              <select
                                value={newFaqCat}
                                onChange={(e) => setNewFaqCat(e.target.value)}
                                className="w-full px-3 py-1.5 border border-slate-200 bg-white rounded-xl"
                              >
                                <option value="Incorporation">Incorporation</option>
                                <option value="Trademark">Trademark</option>
                                <option value="Taxation">Taxation</option>
                                <option value="Compliance">Compliance</option>
                              </select>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <span className="font-bold text-slate-600 block">Answer Body *</span>
                            <textarea
                              required
                              rows={3}
                              placeholder="Type explanation text accurately here..."
                              value={newFaqA}
                              onChange={(e) => setNewFaqA(e.target.value)}
                              className="w-full px-3 py-1.5 border border-slate-200 rounded-xl outline-none"
                            />
                          </div>

                          <button
                            type="submit"
                            className="bg-[#1b2a47] text-amber-300 font-extrabold px-5 py-2 rounded-xl uppercase tracking-wider text-[10px] flex items-center gap-1.5 cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                            <span>Add Question</span>
                          </button>
                        </form>

                        {/* List entries */}
                        <div className="space-y-2">
                          <h5 className="font-extrabold text-slate-700 uppercase">Existing Dynamic FAQs list:</h5>
                          {faqList.length === 0 ? (
                            <p className="text-gray-400 italic">No custom catalog FAQs in Firestore database yet. Write one above to instantly update!</p>
                          ) : (
                            <div className="space-y-2">
                              {faqList.map((f) => (
                                <div key={f.id} className="bg-white border border-slate-200 p-3 rounded-xl flex items-start justify-between gap-4">
                                  <div>
                                    <h6 className="font-black text-slate-800 text-xs">{f.question}</h6>
                                    <p className="text-slate-500 font-semibold text-[11px] pt-1 leading-relaxed">{f.answer}</p>
                                    <span className="text-[9px] bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded text-indigo-700 font-extrabold inline-block mt-2 uppercase">{f.category}</span>
                                  </div>

                                  <button
                                    onClick={() => handleDeleteFaq(f.id)}
                                    className="p-1 rounded text-red-500 hover:bg-slate-100"
                                    title="Delete Answer Item"
                                  >
                                    <Trash className="w-4 h-4" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                      </div>
                    )}
                  </>
                )}
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
