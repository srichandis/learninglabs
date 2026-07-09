import React, { useState } from "react";
import { Quote, Sparkles, Shield, UserCheck, Clock, TrendingDown, PiggyBank, Zap, ArrowUpRight } from "lucide-react";
import { IMPACT_METRICS } from "../data";

export default function Impact() {
  const [hoveredMetricIndex, setHoveredMetricIndex] = useState<number | null>(null);

  // Helper to resolve icon based on statistic
  const getMetricIcon = (title: string, className: string) => {
    if (title.includes("Faster")) return <Clock className={className} />;
    if (title.includes("Attrition")) return <Shield className={className} />;
    if (title.includes("Cost")) return <PiggyBank className={className} />;
    return <Zap className={className} />;
  };

  return (
    <section id="impact" className="py-20 bg-slate-50 border-b border-slate-100 scroll-mt-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Statistics Grid */}
        <div className="space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="font-mono text-xs font-bold tracking-widest text-indigo-600 uppercase bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100">
              Quantifiable Strategic Impact
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Impact Section
            </h2>
            <p className="text-base sm:text-lg text-slate-600 font-sans">
              Deploying scientifically backed tests drives rapid, measurable commercial gains across all recruitment pipelines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {IMPACT_METRICS.map((metric, idx) => {
              const isHovered = hoveredMetricIndex === idx;
              return (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredMetricIndex(idx)}
                  onMouseLeave={() => setHoveredMetricIndex(null)}
                  className={`bg-white rounded-2xl p-6 border border-slate-100 transition-all duration-300 transform relative overflow-hidden shadow-sm hover:shadow-xl ${
                    isHovered ? "-translate-y-1 bg-gradient-to-b from-white to-slate-50/50" : ""
                  }`}
                >
                  {/* Decorative glowing background accent */}
                  <div className={`absolute top-0 right-0 w-20 h-20 bg-indigo-50/40 rounded-bl-full transition-transform duration-300 -z-10 ${
                    isHovered ? "scale-110" : "scale-100"
                  }`} />

                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-3 rounded-xl ${metric.color} shadow-sm`}>
                      {getMetricIcon(metric.title, "w-6 h-6")}
                    </div>
                    <span className="font-mono text-[10px] font-bold text-slate-400">
                      METRIC 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-4xl sm:text-5xl text-slate-900 tracking-tight mb-2">
                    {metric.value}
                  </h3>
                  <h4 className="font-display font-extrabold text-slate-800 text-sm tracking-wide uppercase mb-1">
                    {metric.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    {metric.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Testimonials & Features */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-2xl border border-slate-100 p-8 sm:p-10 shadow-xl relative">
          <div className="absolute top-4 right-4 pointer-events-none opacity-5">
            <Quote className="w-48 h-48 rotate-180" />
          </div>

          {/* Left Column: Quote */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-100 rounded-full px-3 py-1 text-emerald-700 text-xs font-mono font-bold">
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
              <span>Verified Customer Feedback</span>
            </div>

            <div className="space-y-4">
              <p className="font-display font-bold text-lg sm:text-xl text-slate-700 italic leading-relaxed">
                "LearningLabs transformed our hiring. We now identify top talent consistently, and our attrition has dropped significantly."
              </p>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-sky-400 to-indigo-600 flex items-center justify-center font-display font-black text-white shadow-sm shrink-0">
                  SJ
                </div>
                <div>
                  <h5 className="font-display font-extrabold text-slate-800 text-sm">
                    Sarah Johnson
                  </h5>
                  <p className="text-xs text-slate-500">
                    Global HR Director, <span className="font-bold text-slate-600">TechCorp</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Sidebar Badges */}
          <div className="lg:col-span-5 space-y-4 border-t lg:border-t-0 lg:border-l border-slate-100 pt-6 lg:pt-0 lg:pl-8">
            <h4 className="font-display font-extrabold text-xs text-slate-400 uppercase tracking-widest mb-4">
              Core Enterprise Pillars
            </h4>

            {/* Pillar 1 */}
            <div className="flex items-start space-x-3.5 p-3.5 rounded-xl hover:bg-slate-50 transition border border-transparent hover:border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0 text-indigo-600 shadow-sm">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <h5 className="font-display font-bold text-slate-800 text-sm">
                  Scientifically Validated
                </h5>
                <p className="text-xs text-slate-500">
                  Backed by standard I/O psychology.
                </p>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="flex items-start space-x-3.5 p-3.5 rounded-xl hover:bg-slate-50 transition border border-transparent hover:border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center shrink-0 text-teal-600 shadow-sm">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h5 className="font-display font-bold text-slate-800 text-sm">
                  Secure Platform
                </h5>
                <p className="text-xs text-slate-500">
                  GDPR compliant, data encrypted.
                </p>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="flex items-start space-x-3.5 p-3.5 rounded-xl hover:bg-slate-50 transition border border-transparent hover:border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0 text-sky-600 shadow-sm">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h5 className="font-display font-bold text-slate-800 text-sm">
                  Expert Support
                </h5>
                <p className="text-xs text-slate-500">
                  Dedicated customer success team.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
