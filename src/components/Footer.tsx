import React from 'react';
import { Cpu, ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { playCyberSound } from '../utils/audio';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    playCyberSound('click');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-slate-800/80 bg-slate-950 font-mono text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-slate-900 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <div className="font-syne font-bold text-slate-200 text-sm">
              NIVETHA V — AI & DATA SCIENCE ENGINEER
            </div>
            <div className="text-[10px] text-slate-500">
              BUILD v2026.7.27 • APPLE + TESLA + OPENAI DESIGN AESTHETIC
            </div>
          </div>
        </div>

        {/* Center Quick Nav */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
          <a href="#projects" className="hover:text-cyan-300 transition-colors">Projects</a>
          <span>•</span>
          <a href="#skills" className="hover:text-cyan-300 transition-colors">Skills</a>
          <span>•</span>
          <a href="#experience" className="hover:text-cyan-300 transition-colors">Experience</a>
          <span>•</span>
          <a href="#publications" className="hover:text-cyan-300 transition-colors">Research</a>
          <span>•</span>
          <a href="#contact" className="hover:text-cyan-300 transition-colors">Contact</a>
        </div>

        {/* Right Back-to-Top Button */}
        <button
          onClick={scrollToTop}
          className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 transition-all flex items-center gap-1.5"
        >
          <span>BACK TO TOP</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>

      </div>
    </footer>
  );
};
