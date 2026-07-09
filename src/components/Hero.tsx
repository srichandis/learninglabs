import React, { useState, useEffect } from "react";
import { ArrowRight, Sliders, Users, Award, Play } from "lucide-react";
import { COMPANY_LOGOS } from "../data";

interface HeroProps {
  onRequestDemo: () => void;
  onExploreSolutions: () => void;
}

export default function Hero({ onRequestDemo, onExploreSolutions }: HeroProps) {
  // Candidate Score State
  const [techScore, setTechScore] = useState(96);
  const [behavioralScore, setBehavioralScore] = useState(85);
  const [commScore, setCommScore] = useState(94);
  const [overallScore, setOverallScore] = useState(92);

  // Calculate overall weighted score dynamically
  useEffect(() => {
    const weighted = Math.round(techScore * 0.4 + behavioralScore * 0.35 + commScore * 0.25);
    setOverallScore(weighted);
  }, [techScore, behavioralScore, commScore]);

  // Hiring Funnel State
  const [applicantCount, setApplicantCount] = useState(12000);
  
  // Downstream calculations based on standard ratios shown in mockup
  // 12000 -> 6500 assessments (54.1%)
  // 12000 -> 1200 interviews (10.0%)
  // 12000 -> 350 offers (2.9%)
  // 12000 -> 300 hires (2.5%)
  const assessments = Math.round(applicantCount * 0.5416);
  const interviews = Math.round(applicantCount * 0.10);
  const offers = Math.round(applicantCount * 0.0291);
  const hires = Math.round(applicantCount * 0.025);

  // Circle Math
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (overallScore / 100) * circumference;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 py-16 sm:py-24 border-b border-slate-100">
      {/* Background grids and blurs */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <div className="absolute top-12 left-10 w-72 h-72 rounded-full bg-sky-200 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-indigo-200 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Column */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-indigo-50/80 border border-indigo-100 rounded-full px-4 py-1.5 text-indigo-700 text-xs sm:text-sm font-semibold tracking-wide">
              <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse" />
              <span>Next-Gen Talent Assessment Suite</span>
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.1]">
              Hire Right. <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-sky-500 to-emerald-500">
                Drive Performance.
              </span> <br />
              Retain Top Talent.
            </h1>

            <p className="max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-600 leading-relaxed font-sans">
              Our AI-driven platform delivers scientifically validated assessments to identify best-fit candidates, predict performance, and dramatically improve long-term talent retention.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4">
              <button
                onClick={onRequestDemo}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-base font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-xl transition shadow-md hover:shadow-lg cursor-pointer transform hover:-translate-y-0.5"
              >
                Request Demo
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
              <button
                onClick={onExploreSolutions}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-base font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl transition shadow-sm cursor-pointer"
              >
                Explore Solutions
              </button>
            </div>

            {/* Trusted By Logos */}
            <div className="pt-8 border-t border-slate-100 space-y-4">
              <p className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase text-center lg:text-left">
                Empowering Recruitment at Industry Giants
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-4">
                {COMPANY_LOGOS.map((logo, index) => (
                  <div key={index} className="flex items-center justify-center">
                    <span className={`${logo.styledClass} select-none`}>
                      {logo.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Hero Column - Interactive Dashboard Widgets */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            
            {/* Widget 1: Interactive Candidate Scorecard */}
            <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 relative overflow-hidden transition-all duration-300 hover:shadow-2xl">
              {/* Card Accent Grid background */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-sky-50 rounded-bl-full -z-10 opacity-60" />
              
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-indigo-600" />
                  <span className="font-display font-extrabold text-sm text-slate-800 uppercase tracking-wider">
                    Interactive Candidate Profile
                  </span>
                </div>
                <span className="font-mono text-xs text-indigo-600 bg-indigo-50 font-bold px-2 py-0.5 rounded-full">
                  Live Preview
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                {/* Score Circular Meter */}
                <div className="sm:col-span-5 flex flex-col items-center justify-center text-center">
                  <div className="relative w-28 h-28 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      {/* Grey track circle */}
                      <circle
                        cx="56"
                        cy="56"
                        r={radius}
                        stroke="#f1f5f9"
                        strokeWidth="8"
                        fill="transparent"
                      />
                      {/* Value progress circle */}
                      <circle
                        cx="56"
                        cy="56"
                        r={radius}
                        stroke="url(#grad)"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        className="transition-all duration-500 ease-out"
                      />
                      <defs>
                        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#0ea5e9" />
                          <stop offset="50%" stopColor="#6366f1" />
                          <stop offset="100%" stopColor="#10b981" />
                        </linearGradient>
                      </defs>
                    </svg>
                    {/* Centered overall text percentage */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-display font-black text-slate-800 tracking-tight leading-none">
                        {overallScore}%
                      </span>
                      <span className="text-[9px] font-mono font-bold tracking-wider text-slate-400 uppercase mt-1">
                        Match Score
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 text-[11px] font-medium text-slate-500 italic">
                    Weighted Predictor
                  </p>
                </div>

                {/* Score Controls / Sliders */}
                <div className="sm:col-span-7 space-y-4">
                  {/* Tech Skills Slider */}
                  <div>
                    <div className="flex justify-between items-center text-xs font-semibold mb-1">
                      <span className="text-slate-700">Technical Skills (40%)</span>
                      <span className="font-mono text-sky-600 font-bold">{techScore}%</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={techScore}
                      onChange={(e) => setTechScore(Number(e.target.value))}
                      className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-ew-resize accent-sky-500"
                    />
                  </div>

                  {/* Behavioral Fit Slider */}
                  <div>
                    <div className="flex justify-between items-center text-xs font-semibold mb-1">
                      <span className="text-slate-700">Behavioral Fit (35%)</span>
                      <span className="font-mono text-emerald-600 font-bold">{behavioralScore}%</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={behavioralScore}
                      onChange={(e) => setBehavioralScore(Number(e.target.value))}
                      className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-ew-resize accent-emerald-500"
                    />
                  </div>

                  {/* Communication Slider */}
                  <div>
                    <div className="flex justify-between items-center text-xs font-semibold mb-1">
                      <span className="text-slate-700">Communication (25%)</span>
                      <span className="font-mono text-indigo-600 font-bold">{commScore}%</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={commScore}
                      onChange={(e) => setCommScore(Number(e.target.value))}
                      className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-ew-resize accent-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Bottom advice indicator based on values */}
              <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between text-xs text-slate-500">
                <span>Hire Match Recommendation:</span>
                <span className={`font-bold font-mono px-2 py-0.5 rounded-full ${
                  overallScore >= 90 
                    ? "text-emerald-700 bg-emerald-50" 
                    : overallScore >= 75 
                    ? "text-sky-700 bg-sky-50" 
                    : "text-amber-700 bg-amber-50"
                }`}>
                  {overallScore >= 90 ? "🚀 High Priority Hire" : overallScore >= 75 ? "✅ Strong Cultural Match" : "⚠️ Assess Team Dynamics"}
                </span>
              </div>
            </div>

            {/* Widget 2: Interactive Hiring Funnel */}
            <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 transition-all duration-300 hover:shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-indigo-600" />
                  <span className="font-display font-extrabold text-sm text-slate-800 uppercase tracking-wider">
                    Interactive Hiring Funnel
                  </span>
                </div>
                <div className="flex items-center space-x-1 text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span className="font-mono text-[10px] font-bold">40% Time Saved</span>
                </div>
              </div>

              <div className="space-y-4">
                {/* Funnel Input Controller */}
                <div>
                  <div className="flex justify-between items-center text-xs font-semibold mb-1">
                    <span className="text-slate-600">Adjust Talent Pool Scale:</span>
                    <span className="font-mono text-indigo-600 font-bold">
                      {applicantCount.toLocaleString()} Applicants
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="50000"
                    step="500"
                    value={applicantCount}
                    onChange={(e) => setApplicantCount(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-ew-resize accent-indigo-600"
                  />
                </div>

                {/* SVG Funnel Visualizer */}
                <div className="relative pt-2">
                  <div className="space-y-2">
                    
                    {/* Level 1: Applicants */}
                    <div className="flex items-center">
                      <div className="w-32 text-xs font-semibold text-slate-600">Applicants</div>
                      <div className="flex-1 bg-slate-100 rounded-lg h-7 overflow-hidden relative">
                        <div 
                          className="bg-indigo-500 h-full rounded-lg flex items-center justify-end px-3 transition-all duration-300 text-[11px] font-mono font-bold text-white shadow-sm"
                          style={{ width: "100%" }}
                        >
                          {applicantCount.toLocaleString()}
                        </div>
                      </div>
                    </div>

                    {/* Level 2: Assessments */}
                    <div className="flex items-center">
                      <div className="w-32 text-xs font-semibold text-slate-600">Assessments</div>
                      <div className="flex-1 bg-slate-100 rounded-lg h-7 overflow-hidden relative">
                        <div 
                          className="bg-sky-500 h-full rounded-lg flex items-center justify-end px-3 transition-all duration-300 text-[11px] font-mono font-bold text-white shadow-sm"
                          style={{ width: "80%" }}
                        >
                          {assessments.toLocaleString()}
                        </div>
                      </div>
                    </div>

                    {/* Level 3: Interviews */}
                    <div className="flex items-center">
                      <div className="w-32 text-xs font-semibold text-slate-600">Interviews</div>
                      <div className="flex-1 bg-slate-100 rounded-lg h-7 overflow-hidden relative">
                        <div 
                          className="bg-teal-500 h-full rounded-lg flex items-center justify-end px-3 transition-all duration-300 text-[11px] font-mono font-bold text-white shadow-sm"
                          style={{ width: "50%" }}
                        >
                          {interviews.toLocaleString()}
                        </div>
                      </div>
                    </div>

                    {/* Level 4: Offers */}
                    <div className="flex items-center">
                      <div className="w-32 text-xs font-semibold text-slate-600">Offers</div>
                      <div className="flex-1 bg-slate-100 rounded-lg h-7 overflow-hidden relative">
                        <div 
                          className="bg-emerald-500 h-full rounded-lg flex items-center justify-end px-3 transition-all duration-300 text-[11px] font-mono font-bold text-white shadow-sm"
                          style={{ width: "30%" }}
                        >
                          {offers.toLocaleString()}
                        </div>
                      </div>
                    </div>

                    {/* Level 5: Hires */}
                    <div className="flex items-center">
                      <div className="w-32 text-xs font-semibold text-slate-600">Hires</div>
                      <div className="flex-1 bg-slate-100 rounded-lg h-7 overflow-hidden relative">
                        <div 
                          className="bg-indigo-600 h-full rounded-lg flex items-center justify-end px-3 transition-all duration-300 text-[11px] font-mono font-bold text-white shadow-sm"
                          style={{ width: "20%" }}
                        >
                          {hires.toLocaleString()}
                        </div>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Micro Funnel Conversion Info */}
                <div className="pt-2 text-[10px] font-mono font-bold text-slate-400 flex justify-between uppercase">
                  <span>Applicant to Assessment: ~54%</span>
                  <span>Offer Acceptance: ~85%</span>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
