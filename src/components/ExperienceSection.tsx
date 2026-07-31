import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { 
  Briefcase, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  Award, 
  Zap, 
  ArrowUpRight 
} from 'lucide-react';
import { playCyberSound } from '../utils/audio';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-widest uppercase bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-md mb-3">
              <Briefcase className="w-3.5 h-3.5" />
              <span>CAREER HISTORY & IMPACT</span>
            </div>
            <h2 className="font-syne text-3xl sm:text-5xl font-extrabold text-slate-100">
              Work Experience & <span className="gradient-text-shimmer">Leadership</span>
            </h2>
          </div>
          <p className="text-slate-400 text-sm max-w-md font-mono">
            Proven engineering track record in industry AI research labs, startup scale-ups, and enterprise big data pipelines.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-slate-800 ml-4 sm:ml-8 space-y-12">
          {portfolioData.experiences.map((exp) => (
            <div
              key={exp.id}
              onMouseEnter={() => playCyberSound('hover')}
              className="relative pl-6 sm:pl-10 group"
            >
              {/* Timeline Node Icon */}
              <div className="absolute -left-[17px] top-1 w-8 h-8 rounded-xl bg-slate-950 border-2 border-cyan-500 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                <Briefcase className="w-4 h-4" />
              </div>

              {/* Main Card */}
              <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 shadow-xl space-y-4">
                
                {/* Role Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
                  <div>
                    <h3 className="font-syne text-xl sm:text-2xl font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                      {exp.role}
                    </h3>
                    <div className="text-cyan-400 font-mono text-sm font-semibold flex items-center gap-2 mt-0.5">
                      <span>{exp.company}</span>
                      <span className="text-slate-600">•</span>
                      <span className="text-slate-400 font-normal text-xs flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-500" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      {exp.period}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-semibold">
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* Quantitative Impact Callout */}
                <div className="p-3.5 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 text-xs font-mono text-cyan-300 flex items-center gap-2 font-semibold">
                  <Zap className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>KEY IMPACT: {exp.metrics}</span>
                </div>

                {/* Summary */}
                <p className="text-slate-300 text-sm leading-relaxed">
                  {exp.summary}
                </p>

                {/* Bullet Points */}
                <ul className="space-y-2.5 pt-2">
                  {exp.bulletPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Skills Chips */}
                <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-2">
                  {exp.skillsUsed.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 text-slate-300 border border-slate-800 text-xs font-mono"
                    >
                      #{skill}
                    </span>
                  ))}
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
