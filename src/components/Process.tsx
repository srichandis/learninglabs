import React, { useState } from "react";
import * as Icons from "lucide-react";
import { PROCESS_STEPS } from "../data";
import { ProcessStep } from "../types";

export default function Process() {
  const [selectedStep, setSelectedStep] = useState<number>(1);
  const activeStepData = PROCESS_STEPS.find((s) => s.step === selectedStep) || PROCESS_STEPS[0];

  // Helper to dynamically match icon names
  const getIcon = (name: string, className: string) => {
    switch (name) {
      case "Search":
        return <Icons.Search className={className} />;
      case "FileSpreadsheet":
        return <Icons.FileSpreadsheet className={className} />;
      case "Inbox":
        return <Icons.Inbox className={className} />;
      case "Sliders":
        return <Icons.Sliders className={className} />;
      case "Rocket":
        return <Icons.Rocket className={className} />;
      default:
        return <Icons.HelpCircle className={className} />;
    }
  };

  // Mock Simulations for each step to make it highly premium
  const renderStepSimulation = (step: number) => {
    switch (step) {
      case 1:
        return (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
            <span className="font-mono text-[10px] font-bold text-slate-400 uppercase">Live Sandbox: Role Modeler</span>
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700">Choose Job Role Archetype:</label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <span className="p-2 border border-indigo-200 bg-indigo-50/50 text-indigo-700 font-bold rounded-lg text-center">Senior Fullstack Eng</span>
                <span className="p-2 border border-slate-200 bg-white text-slate-600 rounded-lg text-center opacity-60">Staff System Architect</span>
                <span className="p-2 border border-slate-200 bg-white text-slate-600 rounded-lg text-center opacity-60">Lead Data Scientist</span>
                <span className="p-2 border border-slate-200 bg-white text-slate-600 rounded-lg text-center opacity-60">Enterprise Account Exec</span>
              </div>
              <div className="pt-2 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-600">Selected Core Competencies:</p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  <span className="text-[10px] font-bold font-mono px-2 py-0.5 bg-slate-200 text-slate-700 rounded-full">React 19 & TypeScript</span>
                  <span className="text-[10px] font-bold font-mono px-2 py-0.5 bg-slate-200 text-slate-700 rounded-full">System Architecture</span>
                  <span className="text-[10px] font-bold font-mono px-2 py-0.5 bg-slate-200 text-slate-700 rounded-full">Logical Reasoning</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
            <span className="font-mono text-[10px] font-bold text-slate-400 uppercase">Live Sandbox: Test Builder</span>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-600">Generating assessment questions...</p>
              <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-2 text-xs font-mono">
                <span className="text-emerald-600 font-bold">✓ Question 1 generated</span>
                <p className="text-slate-500 italic">"Design a thread-safe message broker with Redis caching..."</p>
                <span className="text-emerald-600 font-bold">✓ Cheating prevention flags set</span>
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2">
            <span className="font-mono text-[10px] font-bold text-slate-400 uppercase">Live Sandbox: Candidate Sandbox</span>
            <div className="bg-slate-900 rounded-xl p-3 text-xs font-mono text-emerald-400 space-y-1 shadow-inner h-28 overflow-hidden">
              <span className="text-slate-500">// Candidate typing code...</span>
              <p>const cache = new RedisCacheClient();</p>
              <p>await cache.set('user:session', token, 3600);</p>
              <p className="text-indigo-400 animate-pulse font-bold">● Active Screen-monitoring... [No Cheating Detected]</p>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
            <span className="font-mono text-[10px] font-bold text-slate-400 uppercase">Live Sandbox: AI Calibration</span>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Code Semantic Match:</span>
                <span className="text-indigo-600">94% Optimal</span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-sky-400 to-indigo-600 h-full w-[94%]" />
              </div>
              <p className="text-[11px] text-slate-500 leading-snug">
                AI analyzed memory leaks, naming variables, big-O complexity, and calibrated raw metrics against 8,500 active engineers.
              </p>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
            <span className="font-mono text-[10px] font-bold text-slate-400 uppercase">Live Sandbox: Recruiter Dashboard</span>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between p-2.5 bg-white border border-indigo-100 rounded-xl shadow-sm">
                <div>
                  <h6 className="text-xs font-bold text-slate-800">Sarah Jenkins</h6>
                  <p className="text-[10px] font-mono font-bold text-emerald-600">Match Score: 92%</p>
                </div>
                <button className="text-[10px] font-bold text-white bg-indigo-600 hover:bg-indigo-700 px-3 py-1 rounded-lg transition">
                  Invite Interview
                </button>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="process" className="py-20 bg-white border-b border-slate-100 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Assessment Process
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-sans">
            How LearningLabs transforms fragmented, opinion-based hiring into a continuous, scientific success cycle. Click any step to inspect active workflows.
          </p>
        </div>

        {/* 5 Steps Interactive Progress Row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-2 items-center mb-16 relative">
          
          {PROCESS_STEPS.map((stepData, index) => {
            const isActive = selectedStep === stepData.step;
            return (
              <React.Fragment key={stepData.step}>
                {/* Step Card */}
                <div
                  onClick={() => setSelectedStep(stepData.step)}
                  className={`group cursor-pointer rounded-2xl p-4 text-center border-2 transition-all duration-300 relative ${
                    isActive
                      ? "border-indigo-600 bg-indigo-50/10 scale-105 shadow-md"
                      : "border-slate-100 hover:border-slate-200 bg-white"
                  }`}
                >
                  {/* Circular Step Badge Indicator */}
                  <div className={`w-12 h-12 rounded-full mx-auto flex items-center justify-center font-display font-black text-base shadow-sm transition-transform group-hover:scale-110 mb-3 ${
                    isActive
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}>
                    {getIcon(stepData.iconName, "w-5 h-5")}
                  </div>

                  <h3 className={`font-display font-extrabold text-sm ${isActive ? "text-indigo-600" : "text-slate-700"}`}>
                    {stepData.step}. {stepData.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 font-medium leading-relaxed">
                    {stepData.description}
                  </p>

                  {/* Tiny step count badge */}
                  <span className="absolute top-2 right-2 font-mono text-[9px] text-slate-400 font-bold bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">
                    STAGE 0{stepData.step}
                  </span>
                </div>

                {/* Arrow connectors in desktop */}
                {index < 4 && (
                  <div className="hidden md:flex items-center justify-center text-slate-300 absolute" style={{
                    left: `${(index + 1) * 20 - 1}%`,
                    width: "2%",
                    zIndex: 0,
                    top: "40%",
                    transform: "translateY(-50%)"
                  }}>
                    <Icons.ChevronRight className="w-5 h-5" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Detailed dynamic view for the active step */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto shadow-inner">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Explanatory text */}
            <div className="md:col-span-7 space-y-4">
              <div className="inline-flex items-center space-x-2 bg-indigo-100/50 border border-indigo-200/50 rounded-full px-3 py-1 text-indigo-700 text-xs font-mono font-extrabold uppercase">
                <span>{activeStepData.badge}</span>
              </div>
              <h4 className="font-display font-black text-2xl text-slate-800 tracking-tight">
                Step 0{activeStepData.step}: {activeStepData.title}
              </h4>
              <p className="text-sm sm:text-base text-slate-600 font-sans leading-relaxed">
                {activeStepData.expandedDetails}
              </p>
              
              <div className="pt-4 border-t border-slate-200 flex items-center space-x-2 text-xs font-mono font-bold text-slate-400">
                <Icons.Sparkles className="w-4 h-4 text-emerald-500" />
                <span>AI Orchestration active at this stage.</span>
              </div>
            </div>

            {/* Sandbox simulation window */}
            <div className="md:col-span-5">
              {renderStepSimulation(selectedStep)}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
