import React from "react";
import { Terminal, Linkedin, Twitter, Facebook } from "lucide-react";

interface FooterProps {
  onScrollTo: (elementId: string) => void;
  onRequestDemo: () => void;
}

export default function Footer({ onScrollTo, onRequestDemo }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Five columns grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          
          {/* Column 1: Company */}
          <div className="space-y-4">
            <h4 className="font-display font-extrabold text-sm text-slate-400 uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hover:text-white transition cursor-pointer">About Us</button></li>
              <li><a href="#careers" className="hover:text-white transition">Careers</a></li>
              <li><a href="#news" className="hover:text-white transition">News</a></li>
              <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>

          {/* Column 2: Solutions */}
          <div className="space-y-4">
            <h4 className="font-display font-extrabold text-sm text-slate-400 uppercase tracking-wider">
              Solutions
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><button onClick={() => onScrollTo("solutions")} className="hover:text-white transition cursor-pointer text-left">Assessments</button></li>
              <li><button onClick={() => onScrollTo("process")} className="hover:text-white transition cursor-pointer text-left">Platform Overview</button></li>
              <li><button onClick={onRequestDemo} className="hover:text-white transition cursor-pointer text-left">Pricing Models</button></li>
            </ul>
          </div>

          {/* Column 3: Industries */}
          <div className="space-y-4">
            <h4 className="font-display font-extrabold text-sm text-slate-400 uppercase tracking-wider">
              Industries
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><a href="#tech" className="hover:text-white transition">Technology</a></li>
              <li><a href="#finance" className="hover:text-white transition">Finance</a></li>
              <li><a href="#healthcare" className="hover:text-white transition">Healthcare</a></li>
              <li><a href="#retail" className="hover:text-white transition">Retail</a></li>
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div className="space-y-4">
            <h4 className="font-display font-extrabold text-sm text-slate-400 uppercase tracking-wider">
              Resources
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><button onClick={() => onScrollTo("resources")} className="hover:text-white transition cursor-pointer text-left">Blog</button></li>
              <li><button onClick={() => onScrollTo("resources")} className="hover:text-white transition cursor-pointer text-left">Case Studies</button></li>
              <li><a href="#webinars" className="hover:text-white transition">Webinars</a></li>
              <li><a href="#help" className="hover:text-white transition">Help Center</a></li>
            </ul>
          </div>

          {/* Column 5: Contact */}
          <div className="space-y-4 col-span-2 md:col-span-1">
            <h4 className="font-display font-extrabold text-sm text-slate-400 uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="font-mono text-xs">info@learninglabs.io</li>
              <li className="font-mono text-xs">+1 (555) 019-2834</li>
              <li className="text-xs text-slate-400 leading-relaxed font-sans">
                100 Pine Street, Suite 2400<br />
                San Francisco, CA 94111
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom border block */}
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          
          {/* Logo brand */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Terminal className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-base tracking-tight text-white">
              Learning<span className="text-indigo-400">Labs</span>
            </span>
          </div>

          {/* Copyright info */}
          <p className="text-xs font-medium text-slate-500 font-sans">
            © {currentYear} LearningLabs Inc. All rights reserved.
          </p>

          {/* Social connections */}
          <div className="flex space-x-4">
            <a href="#linkedin" className="p-2 bg-slate-800 rounded-xl hover:bg-slate-700 hover:text-white text-slate-400 transition" aria-label="LinkedIn">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#twitter" className="p-2 bg-slate-800 rounded-xl hover:bg-slate-700 hover:text-white text-slate-400 transition" aria-label="Twitter">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#facebook" className="p-2 bg-slate-800 rounded-xl hover:bg-slate-700 hover:text-white text-slate-400 transition" aria-label="Facebook">
              <Facebook className="w-4 h-4" />
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}
