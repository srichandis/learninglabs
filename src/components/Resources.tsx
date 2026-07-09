import React, { useState } from "react";
import { BookOpen, FileText, ArrowRight, Download, Eye, Sparkles, CheckCircle } from "lucide-react";
import { RESOURCE_CARDS } from "../data";
import { ResourceCard } from "../types";

export default function Resources() {
  const [readingResource, setReadingResource] = useState<ResourceCard | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<string | null>(null);

  const getIcon = (name: string, className: string) => {
    if (name === "BookOpen") return <BookOpen className={className} />;
    return <FileText className={className} />;
  };

  // Mock outlines for each document to provide real preview engagement
  const documentOutlines: Record<string, { sections: string[]; takeaways: string[] }> = {
    "Technical Hiring Guide": {
      sections: [
        "1. Setting baseline coding thresholds without introducing fatigue",
        "2. Algorithmic vs Sandbox assessments (Choosing the right framework)",
        "3. Automating cheating prevention: Screen isolation and clipboard audits",
        "4. Standardizing peer-percentiles for calibration"
      ],
      takeaways: [
        "Reduces technical interviewer hours by up to 55%",
        "Maintains standard baseline standards across global campuses",
        "Protects employer reputation through supportive candidate UI designs"
      ]
    },
    "Case Study": {
      sections: [
        "1. The scaling bottleneck: 8,000 resumes for 20 slots",
        "2. Designing custom behavioral indicators for fast-growing startup teams",
        "3. Rolling out async communication assessment loops",
        "4. Quantitative Outcomes: Time to fill reduced from 45 to 14 days"
      ],
      takeaways: [
        "Accelerated engineer boarding by 3x",
        "Achieved a 94% offer acceptance rate",
        "Zero voluntary attrition in senior squads during first 12 months"
      ]
    },
    "Whitepaper": {
      sections: [
        "1. Mitigating linguistic and cultural bias in AI NLP scores",
        "2. Machine Learning grading vs manual pull request reviews",
        "3. Safe and transparent LLM prompt strategies",
        "4. Regulatory audits: Meeting GDPR and SOC2 standards"
      ],
      takeaways: [
        "Ensures consistent, objective candidates reviews across geo-regions",
        "Provides safe, defensible candidate grading dossiers",
        "Integrates directly into modern ATS portals seamlessly"
      ]
    }
  };

  const handleRead = (res: ResourceCard) => {
    setReadingResource(res);
    setDownloadProgress(null);
  };

  const handleDownload = (title: string) => {
    setDownloadProgress(title);
    setTimeout(() => {
      setDownloadProgress("COMPLETED");
    }, 1500);
  };

  return (
    <section id="resources" className="py-20 bg-white border-b border-slate-100 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="font-mono text-xs font-bold tracking-widest text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100">
            Insights & Research
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Resources
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-sans">
            Acquire actionable technical talent playbooks, real-world case studies, and scientific whitepapers vetted by lead psychologists.
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {RESOURCE_CARDS.map((res, idx) => (
            <div
              key={idx}
              className="group bg-slate-50 border border-slate-200/60 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:bg-white hover:border-indigo-100 flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-mono font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded">
                  {res.badge}
                </span>
                <span className="text-xs font-mono text-slate-400 font-semibold">
                  {res.readTime}
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-2 flex-grow">
                <div className="flex items-center space-x-2">
                  {getIcon(res.iconName, "w-5 h-5 text-indigo-600")}
                  <span className="text-xs font-mono font-bold text-slate-400 uppercase">
                    {res.category}
                  </span>
                </div>
                <h3 className="font-display font-black text-slate-800 text-lg group-hover:text-indigo-600 transition leading-snug">
                  {res.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed font-sans">
                  {res.description}
                </p>
              </div>

              {/* Actions Footer */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => handleRead(res)}
                  className="inline-flex items-center text-xs font-bold text-slate-600 hover:text-indigo-600 transition cursor-pointer"
                >
                  <Eye className="w-4 h-4 mr-1.5" />
                  Read Outline
                </button>

                <button
                  onClick={() => handleDownload(res.title)}
                  className="inline-flex items-center text-xs font-bold text-indigo-600 hover:text-indigo-700 transition cursor-pointer"
                >
                  <Download className="w-4 h-4 mr-1.5" />
                  Download PDF
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Outline / Read Sandbox Window */}
        {readingResource && (
          <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 shadow-2xl p-6 sm:p-8 max-w-4xl mx-auto space-y-6 animate-fadeIn relative">
            <button
              onClick={() => setReadingResource(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white font-mono text-xs font-bold bg-slate-800 px-2 py-1 rounded border border-slate-700"
            >
              Close Preview
            </button>

            <div className="flex items-center space-x-3 pb-4 border-b border-slate-800">
              <div className="p-2 bg-indigo-600/10 rounded-lg text-indigo-400">
                {getIcon(readingResource.iconName, "w-6 h-6")}
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 uppercase">
                  DOCUMENT REVEAL
                </span>
                <h4 className="font-display font-black text-lg text-white">
                  {readingResource.title} (Draft Outline)
                </h4>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Table of Contents */}
              <div className="space-y-3">
                <h5 className="font-display font-extrabold text-sm text-slate-300 uppercase tracking-wider flex items-center">
                  <Sparkles className="w-4 h-4 text-indigo-400 mr-1.5" />
                  Document Core Sections
                </h5>
                <ul className="space-y-2">
                  {documentOutlines[readingResource.title]?.sections.map((section, sIdx) => (
                    <li key={sIdx} className="text-xs text-slate-400 font-sans leading-relaxed list-disc list-inside">
                      {section}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Core takeaways */}
              <div className="space-y-3">
                <h5 className="font-display font-extrabold text-sm text-emerald-400 uppercase tracking-wider flex items-center">
                  <CheckCircle className="w-4 h-4 text-emerald-400 mr-1.5" />
                  Key Strategic Takeaways
                </h5>
                <ul className="space-y-2">
                  {documentOutlines[readingResource.title]?.takeaways.map((takeaway, tIdx) => (
                    <li key={tIdx} className="text-xs text-slate-300 font-sans leading-relaxed flex items-start space-x-1.5">
                      <span className="text-emerald-400 mt-0.5 shrink-0">✓</span>
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Simulated Action */}
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500">
              <span>Vetted Document Size: 2.4 MB (PDF Format)</span>
              <button
                onClick={() => handleDownload(readingResource.title)}
                className="inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow transition"
              >
                <Download className="w-4 h-4 mr-1.5" />
                Download Full Asset
              </button>
            </div>
          </div>
        )}

        {/* Download Dialog Notification */}
        {downloadProgress && (
          <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-slate-800 flex items-center space-x-3 animate-slideIn">
            <CheckCircle className="w-5 h-5 text-emerald-400" />
            <div>
              <p className="text-xs font-mono text-slate-400 uppercase font-bold">Document Download</p>
              <p className="text-sm font-semibold">
                {downloadProgress === "COMPLETED" 
                  ? "✓ Transfer finished successfully" 
                  : `Preparing: ${downloadProgress}...`}
              </p>
            </div>
            {downloadProgress === "COMPLETED" && (
              <button
                onClick={() => setDownloadProgress(null)}
                className="text-xs text-slate-400 hover:text-white font-bold pl-2"
              >
                Dismiss
              </button>
            )}
          </div>
        )}

      </div>
    </section>
  );
}
