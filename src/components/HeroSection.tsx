import React, { useState, useEffect } from 'react';
import { GlobeCanvas } from './3d/GlobeCanvas';
import { 
  Sparkles, 
  Terminal, 
  ArrowRight, 
  FileText, 
  Github, 
  Linkedin, 
  Cpu, 
  Database, 
  Zap, 
  ShieldCheck, 
  Award, 
  Layers,
  Bot,
  Code2
} from 'lucide-react';
import { playCyberSound } from '../utils/audio';

interface HeroSectionProps {
  onOpenCopilot: () => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenCopilot,
  onOpenResume,
  onOpenContact,
}) => {
  // Typewriter roles
  const roles = [
    "B.Tech. in AI & DS Engineer",
    "CNN & LSTM Deep Learning Specialist",
    "Healthcare AI & Severity Analytics",
    "Infosys Springboard Virtual Intern",
    "NPTEL Java Gold Batch Certified"
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && displayText === currentRole) {
      typingSpeed = 2200; // Pause at full word
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      typingSpeed = 300;
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText === currentRole) {
          setIsDeleting(true);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="hero" className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Availability Badge */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-medium shadow-lg shadow-emerald-950/20">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span>OPEN FOR ENTRY-LEVEL AI/ML & DATA SCIENCE ROLES (KARUR / SF / REMOTE)</span>
          </div>

          <div className="hidden md:flex items-center gap-2 font-mono text-xs text-slate-400 glass-panel px-3 py-1 rounded-md">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>V.S.B. ENGINEERING COLLEGE • CGPA: 8.19 (upto VI Sem)</span>
          </div>
        </div>

        {/* Main Grid: Left Intro + Right 3D Globe */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Greeting Tag */}
            <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-widest uppercase bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-md">
              <Terminal className="w-3.5 h-3.5" />
              <span>SYSTEM.INIT // NIVETHA V PORTFOLIO</span>
            </div>

            {/* Large Animated Name */}
            <div>
              <h1 className="font-syne text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-100 leading-[1.08]">
                NIVETHA <span className="gradient-text-shimmer">V</span>
              </h1>
              
              {/* Typewriter Subtitle */}
              <div className="h-10 mt-3 flex items-center">
                <p className="font-mono text-lg sm:text-2xl font-bold text-cyan-300 flex items-center">
                  <span>{displayText}</span>
                  <span className="animate-pulse ml-1 text-cyan-400">|</span>
                </p>
              </div>
            </div>

            {/* Animated Introduction */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              To obtain an entry-level engineering position where I can utilize my technical knowledge, communication skills, and problem-solving abilities to contribute to organizational objectives while gaining practical experience and advancing my professional career through continuous learning and innovation.
            </p>

            {/* Floating Tech Chips */}
            <div className="flex flex-wrap gap-2 pt-2">
              {[
                "Java (NPTEL Gold)", "Python", "CNN & LSTM", "Machine Learning", 
                "SQL", "HTML/CSS/JS", "Data Visualization", "Infosys Springboard"
              ].map((chip) => (
                <span
                  key={chip}
                  onMouseEnter={() => playCyberSound('hover')}
                  className="px-2.5 py-1 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 text-xs font-mono transition-all duration-200"
                >
                  #{chip}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                onClick={() => playCyberSound('click')}
                className="px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm font-mono flex items-center gap-2 transition-all shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)]"
              >
                <span>EXPLORE MY PROJECTS</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={() => {
                  playCyberSound('ai');
                  onOpenCopilot();
                }}
                className="px-5 py-3.5 rounded-xl glass-panel hover:bg-slate-800/80 border border-cyan-500/40 text-cyan-300 font-bold text-sm font-mono flex items-center gap-2 transition-all shadow-lg shadow-cyan-950/30"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>CHAT WITH AI COPILOT</span>
              </button>

              <button
                onClick={() => {
                  playCyberSound('open');
                  onOpenResume();
                }}
                className="px-4 py-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-slate-100 font-mono text-sm font-semibold flex items-center gap-2 transition-all"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>RESUME (PDF/JSON)</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-slate-400 font-mono text-xs">
              <a
                href="https://github.com/Nivetha112006"
                target="_blank"
                rel="noreferrer"
                onClick={() => playCyberSound('click')}
                className="flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>github/Nivetha112006</span>
              </a>
              <span className="text-slate-700">•</span>
              <a
                href="https://www.linkedin.com/in/nivetha-v-3004062a5/"
                target="_blank"
                rel="noreferrer"
                onClick={() => playCyberSound('click')}
                className="flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>linkedin/nivetha-v</span>
              </a>
              <span className="text-slate-700">•</span>
              <a
                href="https://leetcode.com/u/Nivetha_Vijayakumar/"
                target="_blank"
                rel="noreferrer"
                onClick={() => playCyberSound('click')}
                className="flex items-center gap-1.5 text-amber-400 hover:text-amber-300 transition-colors"
              >
                <Code2 className="w-4 h-4" />
                <span>LeetCode/Nivetha_Vijayakumar</span>
              </a>
            </div>

          </div>

          {/* Right 3D Rotating Globe & Floating AI Cards */}
          <div className="lg:col-span-5 relative">
            <div className="relative glass-panel rounded-3xl p-4 border border-cyan-500/20 shadow-2xl shadow-cyan-950/30 overflow-hidden">
              
              {/* Background Glow */}
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

              {/* Title Badge inside card */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-800/80 px-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="font-mono text-xs text-slate-300 font-semibold">NEURAL GLOBE INTELLIGENCE</span>
                </div>
                <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                  REAL-TIME 3D
                </span>
              </div>

              {/* 3D Globe Canvas */}
              <GlobeCanvas />

              {/* Floating Quick Feature Card */}
              <div className="mt-3 p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs font-mono space-y-2">
                <div className="text-slate-400 text-[10px] uppercase tracking-wider flex justify-between">
                  <span>FEATURED PROJECT HIGHLIGHT</span>
                  <span className="text-cyan-400">CNN + LSTM PIPELINE</span>
                </div>
                <div className="flex items-center justify-between text-slate-200">
                  <span className="font-semibold text-cyan-300">Detecting Violence in Video</span>
                  <span className="text-emerald-400 font-bold">Real-time Detection</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-gradient-to-r from-cyan-500 to-emerald-400 h-full w-[94%]" />
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Key Metrics Counter Bar */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            {
              stat: "8.19",
              label: "B.Tech AI & DS CGPA",
              sub: "V.S.B. Engineering College",
              icon: Cpu,
              color: "text-cyan-400"
            },
            {
              stat: "2nd Prize",
              label: "National Level Symposium",
              sub: "Healthcare AI Paper Presentation",
              icon: Award,
              color: "text-amber-400"
            },
            {
              stat: "Infosys",
              label: "Springboard Virtual Intern",
              sub: "AI Player Price Prediction",
              icon: Database,
              color: "text-emerald-400"
            },
            {
              stat: "Gold Batch",
              label: "NPTEL Java Certification",
              sub: "Jul-Oct 2025 Examination",
              icon: Zap,
              color: "text-violet-400"
            }
          ].map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                onMouseEnter={() => playCyberSound('hover')}
                className="glass-panel p-5 rounded-2xl border border-slate-800/90 hover:border-cyan-500/30 transition-all duration-300 group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`font-syne text-3xl sm:text-4xl font-extrabold ${item.color} group-hover:scale-105 transition-transform`}>
                    {item.stat}
                  </span>
                  <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 group-hover:border-slate-700">
                    <IconComp className={`w-5 h-5 ${item.color}`} />
                  </div>
                </div>
                <div className="font-semibold text-sm text-slate-200">
                  {item.label}
                </div>
                <div className="text-xs font-mono text-slate-400 mt-1">
                  {item.sub}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
