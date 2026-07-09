import React, { useState } from "react";
import { X, Check, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";
import { COMPARISON_DATA } from "../data";

export default function Comparison() {
  const [selectedRowIndex, setSelectedRowIndex] = useState<number | null>(null);

  // Deep dive information for each comparative row
  const deepDives = [
    {
      title: "Gut Feeling vs. Scientific Data",
      description: "Traditional hiring relies on resumes and initial 15-minute impressions, which are highly subjective and introduce bias. LearningLabs injects standardized, structured challenges backed by cognitive and coding metrics to isolate actual potential."
    },
    {
      title: "Fragmented Processes vs. Universal Scale",
      description: "When assessments are built on the fly, candidates face wildly varying standards. LearningLabs scales automatically, testing 10 or 10,000 candidates with identical integrity and grading calibrations."
    },
    {
      title: "Delayed Feedback vs. Rapid Ingestion",
      description: "Manual grading, code review, and coordination delays bottleneck recruitment, causing top candidates to drop off. AI-driven test suites grade instantly, letting recruiters schedule interviews in minutes, not weeks."
    },
    {
      title: "Attrition Costs vs. Talent Longevity",
      description: "Hiring the wrong person costs 1.5x their salary. Testing cognitive, cultural, and precise job alignment ensures recruits succeed long-term, reducing involuntary turnover by up to 40%."
    },
    {
      title: "Stuffy Quizzes vs. Interactive Candor",
      description: "Stale multiple-choice templates cause high candidate dropout rates. LearningLabs provides an interactive, beautiful browser playground that candidates love, boosting completion rates and protecting your employer brand."
    }
  ];

  return (
    <section id="comparison" className="py-20 bg-slate-900 text-white scroll-mt-12 overflow-hidden relative">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1 text-xs text-indigo-400 font-mono font-bold tracking-widest uppercase">
            Head-to-Head Comparison
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-white">
            Comparison Section
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base font-sans">
            Why leading tech enterprises are migrating away from traditional resume vetting. Click any comparative row below to reveal the strategic impact.
          </p>
        </div>

        {/* Comparison Table / Box */}
        <div className="bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
          {/* Table Headers */}
          <div className="grid grid-cols-12 border-b border-slate-800 bg-slate-950/80 px-6 py-4">
            <div className="col-span-6 font-display font-extrabold text-sm text-slate-400 uppercase tracking-wider">
              Traditional Hiring
            </div>
            <div className="col-span-6 font-display font-extrabold text-sm text-emerald-400 uppercase tracking-wider text-right sm:text-left sm:pl-6">
              LearningLabs BestFit
            </div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-slate-800/60">
            {COMPARISON_DATA.map((row, idx) => {
              const isSelected = selectedRowIndex === idx;
              return (
                <div key={idx} className="transition-all duration-200 hover:bg-slate-900/40">
                  <div
                    onClick={() => setSelectedRowIndex(isSelected ? null : idx)}
                    className="grid grid-cols-12 items-center px-6 py-4 cursor-pointer gap-2"
                  >
                    {/* Traditional */}
                    <div className="col-span-6 flex items-center space-x-3 pr-2">
                      <div className="w-6 h-6 rounded-full bg-red-500/10 flex items-center justify-center shrink-0 border border-red-500/20">
                        <X className="w-3.5 h-3.5 text-red-400" />
                      </div>
                      <span className="text-sm sm:text-base font-medium text-slate-300">
                        {row.traditionalText}
                      </span>
                    </div>

                    {/* BestFit */}
                    <div className="col-span-6 flex items-center justify-between sm:justify-start sm:space-x-3 sm:pl-6 pl-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 border border-emerald-500/20 shadow-sm shadow-emerald-500/10">
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        </div>
                        <span className="text-sm sm:text-base font-bold text-emerald-400">
                          {row.learningLabsText}
                        </span>
                      </div>
                      
                      {/* Info Expand Trigger */}
                      <span className="hidden sm:inline-flex text-[10px] font-mono font-bold text-slate-500 hover:text-indigo-400 transition bg-slate-900 border border-slate-800 px-2 py-0.5 rounded ml-auto">
                        {isSelected ? "Collapse" : "Why it Matters"}
                      </span>
                    </div>
                  </div>

                  {/* Expander Box */}
                  {isSelected && (
                    <div className="px-6 pb-5 pt-1 text-sm bg-slate-900/30 border-t border-dashed border-slate-800/60 animate-fadeIn space-y-3">
                      <div className="flex items-start space-x-2.5">
                        <div className="w-5 h-5 rounded bg-indigo-500/10 flex items-center justify-center shrink-0 border border-indigo-500/20 mt-0.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-display font-extrabold text-white text-sm">
                            {deepDives[idx].title}
                          </h4>
                          <p className="text-slate-400 leading-relaxed font-sans max-w-2xl">
                            {deepDives[idx].description}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Micro advice tag */}
        <div className="mt-6 flex items-center justify-center space-x-2 text-xs text-slate-500">
          <HelpCircle className="w-4 h-4 text-slate-500" />
          <span>Interactive Grid: Click any comparison item above to review analytical deep dives.</span>
        </div>

      </div>
    </section>
  );
}
