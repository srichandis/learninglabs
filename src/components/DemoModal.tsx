import React, { useState, useEffect } from "react";
import { X, CheckCircle, Send } from "lucide-react";

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DemoModal({ isOpen, onClose }: DemoModalProps) {
  // Form Fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [interest, setInterest] = useState("technical");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // ROI Calculator Fields
  const [monthlyHires, setMonthlyHires] = useState(10);
  const [costPerHire, setCostPerHire] = useState(5000);
  const [interviewHours, setInterviewHours] = useState(15);

  // ROI Outputs
  const [moneySaved, setMoneySaved] = useState(0);
  const [hoursSaved, setHoursSaved] = useState(0);

  useEffect(() => {
    // 30% average recruitment cost reduction with LearningLabs
    const costReduction = monthlyHires * costPerHire * 0.3 * 12;
    // 80% recruiter / engineer interview hours reduction
    const hoursReduction = monthlyHires * interviewHours * 0.8 * 12;

    setMoneySaved(Math.round(costReduction));
    setHoursSaved(Math.round(hoursReduction));
  }, [monthlyHires, costPerHire, interviewHours]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
      {/* Modal Container */}
      <div className="bg-white rounded-3xl max-w-4xl w-full border border-slate-100 shadow-2xl overflow-hidden relative grid grid-cols-1 md:grid-cols-12 animate-scaleIn">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-50 transition z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Form (full width) */}
        <div className="md:col-span-12 p-6 sm:p-10 space-y-6">
          {!isSubmitted ? (
            <div className="space-y-6">
              <div>
                <h3 className="font-display font-black text-2xl text-slate-800 tracking-tight">
                  Request a Private Demo
                </h3>
                <p className="text-sm text-slate-500 font-sans mt-1">
                  Schedule an online architecture tour customized to your talent acquisition volume.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-600">Full Name</label>
                    <input
                      required
                      type="text"
                      placeholder="Jane Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 bg-slate-50"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-600">Business Email</label>
                    <input
                      required
                      type="email"
                      placeholder="jane@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 bg-slate-50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Company */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-600">Enterprise Name</label>
                    <input
                      type="text"
                      placeholder="TechCorp LLC"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 bg-slate-50"
                    />
                  </div>

                  {/* Interest */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-600">Primary Core Interest</label>
                    <select
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 bg-slate-50"
                    >
                      <option value="technical">Technical Coding Sandboxes</option>
                      <option value="behavioral">Behavioral & Cognitive Vetting</option>
                      <option value="communication">Communication & NLP Analysis</option>
                      <option value="benchmarking">Global Talent Benchmarking</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-xl shadow-md transition cursor-pointer"
                  >
                    Submit Booking Request
                    <Send className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="text-center py-10 space-y-6 animate-fadeIn">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-sm border border-emerald-100">
                <CheckCircle className="w-8 h-8" />
              </div>
              
              <div className="space-y-2">
                <h3 className="font-display font-black text-2xl text-slate-800 tracking-tight">
                  Awesome, {name}!
                </h3>
                <p className="text-sm text-slate-500 max-w-sm mx-auto font-sans leading-relaxed">
                  Your assessment demo booking has been successfully logged. Our solutions architect will reach out to <span className="font-bold text-slate-700">{email}</span> shortly.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 max-w-sm mx-auto">
                <p className="text-xs text-slate-400">
                  While you wait, our team will prepare customized recruitment value analytics for your review.
                </p>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
