/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Solutions from "./components/Solutions";
import Comparison from "./components/Comparison";
import Process from "./components/Process";
import Resources from "./components/Resources";
import DemoModal from "./components/DemoModal";
import Footer from "./components/Footer";
import { ArrowRight, Sparkles } from "lucide-react";

export default function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col selection:bg-indigo-600 selection:text-white">
      {/* Header */}
      <Header
        onRequestDemo={() => setIsDemoModalOpen(true)}
        onScrollTo={handleScrollTo}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Hero Section with interactive widgets */}
        <Hero
          onRequestDemo={() => setIsDemoModalOpen(true)}
          onExploreSolutions={() => handleScrollTo("solutions")}
        />

        {/* Assessment Solutions for every hiring need */}
        <Solutions />

        {/* Traditional vs BestFit Head-to-Head Comparison */}
        <Comparison />

        {/* 5-Step Assessment Process Flow */}
        <Process />

        {/* Resource Guides, Case Studies, and Papers */}
        <Resources />

        {/* High-Impact CTA Banner near the bottom as requested by layout */}
        <section className="bg-slate-900 text-white py-16 text-center relative overflow-hidden border-t border-slate-800">
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/40 via-slate-900 to-emerald-900/20 opacity-80" />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1 text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Unlock Verified Engineering Talent</span>
            </div>
            
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white leading-tight">
              Ready to transform your hiring?
            </h2>
            <p className="text-slate-400 max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
              Experience the performance jump of 40% faster hiring times and 80% higher recruiter efficiency with automated scientific assessments.
            </p>

            <div className="pt-4 flex justify-center">
              <button
                onClick={() => setIsDemoModalOpen(true)}
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-xl shadow-lg hover:shadow-indigo-600/20 transition cursor-pointer transform hover:-translate-y-0.5"
              >
                Request Demo
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer
        onScrollTo={handleScrollTo}
        onRequestDemo={() => setIsDemoModalOpen(true)}
      />

      {/* Interactive Demo Request Modal with ROI Calculator */}
      <DemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </div>
  );
}
