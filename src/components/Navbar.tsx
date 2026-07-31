import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Bot, 
  FileText, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Menu, 
  X, 
  Send, 
  Cpu, 
  Download,
  Layers,
  Award,
  BookOpen,
  Briefcase
} from 'lucide-react';
import { playCyberSound, toggleSound, isSoundEnabled } from '../utils/audio';

interface NavbarProps {
  onOpenCopilot: () => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCopilot,
  onOpenResume,
  onOpenContact,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['hero', 'education', 'projects', 'skills', 'experience', 'publications', 'resume', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAudioToggle = () => {
    const state = toggleSound();
    setSoundOn(state);
    playCyberSound('click');
  };

  const navLinks = [
    { name: 'Overview', href: '#hero', id: 'hero' },
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Skills Matrix', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Research', href: '#publications', id: 'publications' },
    { name: 'Resume', href: '#resume', id: 'resume' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 shadow-2xl shadow-cyan-950/20'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={() => playCyberSound('click')}
          className="group flex items-center gap-3 cursor-pointer"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900 border border-cyan-500/30 group-hover:border-cyan-400 group-hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all duration-300">
            <Cpu className="w-5 h-5 text-cyan-400 group-hover:rotate-180 transition-transform duration-700" />
            <span className="absolute -bottom-0.5 -right-0.5 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
          </div>
          <div>
            <div className="font-syne font-bold text-lg tracking-wider text-slate-100 group-hover:text-cyan-300 transition-colors flex items-center gap-1.5">
              NIVETHA V
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                AI/DS
              </span>
            </div>
            <div className="text-[10px] font-mono text-slate-400">
              B.TECH AI & DS ENGINEER
            </div>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 glass-panel px-3 py-1.5 rounded-full border border-slate-800/80">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onMouseEnter={() => playCyberSound('hover')}
                onClick={() => playCyberSound('click')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_12px_rgba(6,182,212,0.2)]'
                    : 'text-slate-300 hover:text-slate-100 hover:bg-slate-800/50'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-2.5">
          {/* Audio Synthesizer Toggle */}
          <button
            onClick={handleAudioToggle}
            onMouseEnter={() => playCyberSound('hover')}
            title={soundOn ? 'Mute Cyber Audio UI' : 'Enable Cyber Audio UI'}
            className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-cyan-300 transition-all"
          >
            {soundOn ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* AI Recruiter Assistant Copilot Button */}
          <button
            onClick={() => {
              playCyberSound('ai');
              onOpenCopilot();
            }}
            onMouseEnter={() => playCyberSound('hover')}
            className="relative group px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-purple-500/20 hover:from-cyan-500/30 hover:to-purple-500/30 border border-cyan-500/40 text-cyan-300 font-mono text-xs font-semibold flex items-center gap-2 transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.15)] hover:shadow-[0_0_25px_rgba(6,182,212,0.3)]"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '4s' }} />
            <span>AI COPILOT</span>
            <span className="text-[9px] bg-cyan-400 text-slate-950 font-bold px-1.5 py-0.2 rounded-full">
              ASK ME
            </span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => {
              playCyberSound('ai');
              onOpenCopilot();
            }}
            className="p-2 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300"
            title="AI Copilot"
          >
            <Bot className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              playCyberSound('click');
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-panel border-b border-slate-800/80 px-6 py-6 mt-3 space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => {
                  playCyberSound('click');
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 text-sm font-medium text-slate-200 hover:text-cyan-300 hover:border-cyan-500/40"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2.5 border-t border-slate-800">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-cyan-300 font-mono text-xs font-semibold flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" /> VIEW TAILORED RESUME (PDF/JSON)
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="w-full py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-mono text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
            >
              CONTACT & SCHEDULE MEETING
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
