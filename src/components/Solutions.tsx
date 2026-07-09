import React, { useState } from "react";
import * as Icons from "lucide-react";
import { ASSESSMENT_SOLUTIONS } from "../data";
import { AssessmentSolution } from "../types";

export default function Solutions() {
  const [activeSolution, setActiveSolution] = useState<AssessmentSolution>(ASSESSMENT_SOLUTIONS[0]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Helper to dynamically get Lucide icons by name
  const getIcon = (name: string, className: string) => {
    switch (name) {
      case "Terminal":
        return <Icons.Terminal className={className} />;
      case "Brain":
        return <Icons.BrainCircuit className={className} />;
      case "MessageSquare":
        return <Icons.MessageSquareMore className={className} />;
      case "BarChart3":
        return <Icons.BarChart3 className={className} />;
      case "GraduationCap":
        return <Icons.GraduationCap className={className} />;
      case "Briefcase":
        return <Icons.Briefcase className={className} />;
      default:
        return <Icons.HelpCircle className={className} />;
    }
  };

  const activeQuestion = activeSolution.sampleQuestions[currentQuestionIndex] || activeSolution.sampleQuestions[0];

  const handleSelectSolution = (sol: AssessmentSolution) => {
    setActiveSolution(sol);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
  };

  const handleOptionClick = (idx: number) => {
    if (isSubmitted) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;
    setIsSubmitted(true);
  };

  const handleNextQuestion = () => {
    const nextIdx = currentQuestionIndex + 1;
    if (nextIdx < activeSolution.sampleQuestions.length) {
      setCurrentQuestionIndex(nextIdx);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      // Loop or stay on 0
      setCurrentQuestionIndex(0);
      setSelectedOption(null);
      setIsSubmitted(false);
    }
  };

  return (
    <section id="solutions" className="py-20 bg-slate-50 border-b border-slate-100 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Assessment Solutions for Every Hiring Need
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-sans">
            Scientifically validated testing templates designed to target multiple skill vectors. Select a category below to experience our interactive assessment sandbox.
          </p>
        </div>

        {/* Cards row: titles only */}
        <div className="flex space-x-6 overflow-x-auto mb-16">
          {ASSESSMENT_SOLUTIONS.map((sol) => {
            const isActive = activeSolution.id === sol.id;
            return (
              <div
                key={sol.id}
                onClick={() => handleSelectSolution(sol)}
                className={`min-w-[220px] flex-shrink-0 cursor-pointer rounded-2xl p-6 bg-white border transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg ${
                  isActive
                    ? "border-indigo-600 ring-2 ring-indigo-50/50 shadow-md"
                    : "border-slate-100 hover:border-slate-300"
                }`}
              >
                <h3 className="font-display font-extrabold text-slate-800 text-lg text-center transition">
                  {sol.title}
                </h3>
              </div>
            );
          })}
        </div>

        {/* Sandbox assessment testing module */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden max-w-4xl mx-auto">
          {/* Module Banner Header */}
          <div className="bg-slate-900 px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800">
            <div className="flex items-center space-x-3">
              <div className={`p-1.5 rounded-lg bg-gradient-to-tr ${activeSolution.color} text-white`}>
                {getIcon(activeSolution.iconName, "w-4 h-4")}
              </div>
              <div>
                <span className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase">
                  Assessment Playground
                </span>
                <h4 className="font-display font-extrabold text-white text-sm -mt-0.5">
                  {activeSolution.title} (Live Demo)
                </h4>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 text-xs font-mono font-semibold">
              <span className="text-slate-400">Time Limit: 2:00</span>
              <span className="text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Anti-Plagiarism Lock Active
              </span>
            </div>
          </div>

          {/* Playground Body */}
          <div className="p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono text-slate-400 uppercase font-bold">
                <span>Question {currentQuestionIndex + 1} of {activeSolution.sampleQuestions.length}</span>
                <span>Category: {activeSolution.title}</span>
              </div>
              <h5 className="font-display font-extrabold text-slate-800 text-lg leading-snug">
                {activeQuestion.question}
              </h5>
            </div>

            {/* Options list */}
            <div className="grid grid-cols-1 gap-3">
              {activeQuestion.options.map((option, idx) => {
                let optionStyle = "border-slate-200 hover:border-slate-300 bg-white";
                
                if (selectedOption === idx) {
                  optionStyle = "border-indigo-600 bg-indigo-50/20";
                }
                
                if (isSubmitted) {
                  if (idx === activeQuestion.correctIndex) {
                    optionStyle = "border-emerald-500 bg-emerald-50 text-emerald-900";
                  } else if (selectedOption === idx) {
                    optionStyle = "border-red-500 bg-red-50 text-red-900";
                  } else {
                    optionStyle = "border-slate-200 opacity-60 bg-slate-50";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isSubmitted}
                    onClick={() => handleOptionClick(idx)}
                    className={`w-full text-left p-4 rounded-xl border-2 font-medium text-sm transition flex items-start space-x-3 ${optionStyle}`}
                  >
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center font-mono text-xs font-black border mt-0.5 shrink-0 ${
                      selectedOption === idx
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "border-slate-300 text-slate-500 bg-slate-50"
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="leading-relaxed">{option}</span>
                  </button>
                );
              })}
            </div>

            {/* Submit or Explanation box */}
            {isSubmitted && (
              <div className="p-4 rounded-xl border border-indigo-100 bg-indigo-50/10 space-y-2 animate-fadeIn">
                <div className="flex items-center space-x-2 text-indigo-800">
                  <Icons.Lightbulb className="w-5 h-5 shrink-0 text-indigo-600" />
                  <span className="font-display font-extrabold text-sm">
                    Psychological & Performance Rationale
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  {activeQuestion.explanation}
                </p>
              </div>
            )}

            {/* Actions Footer */}
            <div className="flex items-center justify-between border-t border-slate-100 pt-6">
              <span className="text-xs text-slate-400 italic">
                *Demo assessments provide representative behavioral, logic, and code challenges.
              </span>

              <div className="flex space-x-3">
                {!isSubmitted ? (
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={selectedOption === null}
                    className={`inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-xl shadow-md transition cursor-pointer ${
                      selectedOption === null
                        ? "bg-slate-100 text-slate-400 cursor-not-allowed shadow-none"
                        : "bg-indigo-600 text-white hover:bg-indigo-700 active:bg-indigo-800"
                    }`}
                  >
                    Submit Answer
                    <Icons.CheckCircle className="w-4 h-4 ml-2" />
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuestion}
                    className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-xl shadow-md transition cursor-pointer"
                  >
                    {activeSolution.sampleQuestions.length > 1 && currentQuestionIndex < activeSolution.sampleQuestions.length - 1
                      ? "Next Question"
                      : "Try Another Type"}
                    <Icons.ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
