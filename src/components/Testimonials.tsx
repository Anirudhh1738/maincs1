import React, { useEffect, useState, FormEvent } from "react";
import { Star, MessageSquareQuote, CheckCircle, Shield, PlusCircle } from "lucide-react";
import { collection, query, where, getDocs, addDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { Testimonial } from "../types";

export default function Testimonials() {
  const { user } = useAuth();
  const [dbTestimonials, setDbTestimonials] = useState<Testimonial[]>([]);
  const [newReview, setNewReview] = useState("");
  const [newName, setNewName] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const staticReviews = [
    {
      id: "static-1",
      name: "Ebin Prabhu",
      review: "It was an amazing experience with Mrs. Priyanka Das. She responded quickly and clarified all my doubts. Thank you for your support.",
      rating: 5,
      createdAt: new Date().toISOString(),
      approved: true
    },
    {
      id: "static-2",
      name: "Sanya Sen",
      review: "Very professional and highly communicative! My Pvt Ltd incorporation took less than 10 days structure-to-finish without any back and forth queries.",
      rating: 5,
      createdAt: new Date().toISOString(),
      approved: true
    },
    {
      id: "static-3",
      name: "Rajesh K. Verma",
      review: "Got my Trademark Objection resolved swiftly. They drafted a perfect response, saving our brand identity. Extremely thankful for the entire Legal Team.",
      rating: 5,
      createdAt: new Date().toISOString(),
      approved: true
    }
  ];

  useEffect(() => {
    async function loadTestimonials() {
      try {
        const q = query(collection(db, "testimonials"), where("approved", "==", true));
        const snap = await getDocs(q);
        const fetched = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Testimonial));
        setDbTestimonials(fetched);
      } catch (err) {
        console.warn("Loading database testimonials failed:", err);
      }
    }
    loadTestimonials();
  }, []);

  const handleTestimonialSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!newReview.trim()) return;
    setIsSubmitting(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const clientName = user?.displayName || newName.trim() || "Anonymous Customer";
      const item = {
        name: clientName,
        review: newReview.trim(),
        rating: newRating,
        createdAt: new Date().toISOString(),
        approved: false // Needs admin approval
      };

      await addDoc(collection(db, "testimonials"), item);
      setSuccessMsg("Your testimonial was submitted! It will appear after administrator approval.");
      setNewReview("");
      setNewName("");
    } catch (err) {
      setErrorMsg("Failed to upload testimonial. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const allReviews = [...staticReviews, ...dbTestimonials];

  return (
    <section id="customer-reviews-section" className="py-16 px-4 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header Heading */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs text-indigo-750 bg-indigo-50 border border-indigo-200 font-extrabold px-3 py-1 rounded-full tracking-wide inline-block uppercase">
            Client Success
          </span>
          <h3 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight">
            Trusted Customer Testimonials
          </h3>
          <p className="text-sm text-slate-500 font-medium">
            Hear directly from our verified clients about their actual speed, filing coordination, and trademark certification outcomes.
          </p>
        </div>

        {/* Testimonials Review Cards list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allReviews.map((rev) => (
            <div 
              key={rev.id}
              className="bg-white border border-slate-250 p-6 rounded-2xl md:p-8 flex flex-col justify-between space-y-4 hover:shadow-lg transition-all"
            >
              <div className="space-y-3">
                {/* 5 Stars and verification */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] bg-emerald-50 text-emerald-700 font-extrabold px-2 py-0.5 rounded uppercase">
                    <CheckCircle className="w-3 h-3 text-emerald-500 shrink-0" />
                    <span>Verified Client</span>
                  </span>
                </div>

                <div className="relative text-slate-600 text-sm leading-relaxed font-medium">
                  <MessageSquareQuote className="absolute -top-3.5 -left-2 text-slate-100 w-10 h-10 -z-0 select-none font-serif" />
                  <p className="relative z-10 italic">“{rev.review}”</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                <div className="w-9 h-9 rounded-full bg-slate-100 text-[#1b2a47] font-black flex items-center justify-center text-sm border border-slate-200 uppercase">
                  {rev.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-800 uppercase tracking-tight">{rev.name}</h4>
                  <p className="text-[10px] text-gray-400 font-bold">Google Local Guide Reviewer</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Submit Review Card bottom banner */}
        <div className="max-w-2xl mx-auto bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-2">
            <PlusCircle className="w-5 h-5 text-indigo-900 shrink-0" />
            <h4 className="text-sm font-extrabold text-slate-800">Add Your Genuine Experience</h4>
          </div>

          <form onSubmit={handleTestimonialSubmit} className="space-y-4 text-xs">
            {successMsg && (
              <div className="p-3 bg-emerald-50 text-emerald-800 font-bold rounded-lg border border-emerald-200">
                {successMsg}
              </div>
            )}
            {errorMsg && (
              <div className="p-3 bg-red-50 text-red-700 font-semibold rounded-lg border border-red-200">
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {!user && (
                <div className="space-y-1">
                  <span className="font-extrabold text-slate-700 uppercase block">Your Name *</span>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl outline-none focus:ring-1 focus:ring-[#1b2a47] bg-slate-50/50"
                  />
                </div>
              )}
              <div className="space-y-1">
                <span className="font-extrabold text-slate-700 uppercase block">Rating *</span>
                <select
                  value={newRating}
                  onChange={(e) => setNewRating(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl outline-none focus:ring-1 focus:ring-[#1b2a47] bg-white text-xs"
                >
                  <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                  <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                  <option value={3}>⭐⭐⭐ (3 Stars)</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <span className="font-extrabold text-slate-700 uppercase block">Review message *</span>
              <textarea
                required
                rows={3}
                placeholder="Share how our corporate compliance agents assisted you..."
                value={newReview}
                onChange={(e) => setNewReview(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl outline-none focus:ring-1 focus:ring-[#1b2a47] bg-slate-50/50 resize-y"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#1b2a47] hover:bg-indigo-950 text-white font-extrabold px-6 py-2 rounded-lg cursor-pointer transition-colors shadow-sm inline-flex items-center gap-1"
            >
              <span>Submit Review</span>
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
