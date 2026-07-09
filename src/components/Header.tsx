import React from "react";
import { Terminal, Menu, X, ArrowRight } from "lucide-react";

interface HeaderProps {
  onRequestDemo: () => void;
  onScrollTo: (elementId: string) => void;
}

export default function Header({ onRequestDemo, onScrollTo }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { label: "Solutions", id: "solutions" },
    { label: "Assessments", id: "process" },
    { label: "Comparison", id: "comparison" },
    { label: "Resources", id: "resources" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} 
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 via-indigo-500 to-emerald-500 p-[2px] shadow-sm transition-transform group-hover:scale-105">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                <Terminal className="w-5 h-5 text-indigo-600" />
              </div>
            </div>
            <div>
              <span className="font-display font-bold text-xl tracking-tight text-slate-900">
                Learning<span className="text-indigo-600">Labs</span>
              </span>
              <span className="block text-[9px] font-mono tracking-widest text-emerald-600 uppercase font-bold -mt-1">
                AI Assessments
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onScrollTo(item.id)}
                className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition duration-150 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-indigo-600 after:transition-all hover:after:w-full"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Call to Action */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={onRequestDemo}
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-xl transition shadow-md hover:shadow-lg hover:scale-[1.02] cursor-pointer"
            >
              Request Demo
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-500 hover:text-slate-900 p-2 rounded-lg hover:bg-slate-50 transition"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 py-4 px-4 space-y-3 shadow-lg animate-fadeIn">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onScrollTo(item.id);
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-2 rounded-xl text-base font-semibold text-slate-700 hover:bg-slate-50 hover:text-indigo-600 transition"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 px-4">
            <button
              onClick={() => {
                onRequestDemo();
                setMobileMenuOpen(false);
              }}
              className="w-full inline-flex items-center justify-center px-4 py-3 text-base font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md transition"
            >
              Request Demo
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
