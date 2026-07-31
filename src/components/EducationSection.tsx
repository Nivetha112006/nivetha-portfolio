import React from 'react';
import { GraduationCap, Award, BookOpen, Calendar, MapPin, CheckCircle, Trophy, Users } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { playCyberSound } from '../utils/audio';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2 mb-12">
          <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-widest uppercase bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-md">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC FOUNDATION // EDUCATION</span>
          </div>
          <h2 className="font-syne text-3xl sm:text-4xl font-bold text-slate-100 tracking-tight">
            Educational <span className="text-cyan-400">Background</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-2xl font-sans">
            Formal engineering degree in Artificial Intelligence & Data Science along with high school academic achievements and sports leadership.
          </p>
        </div>

        {/* Education Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {portfolioData.education.map((edu, index) => (
            <div
              key={index}
              onMouseEnter={() => playCyberSound('hover')}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between relative group hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]"
            >
              <div className="space-y-4">
                {/* Degree Header & Badge */}
                <div className="flex items-start justify-between gap-3">
                  <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:scale-110 transition-transform">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-300">
                    {edu.period}
                  </span>
                </div>

                {/* Degree & Institution */}
                <div>
                  <h3 className="font-syne text-lg font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                    {edu.degree}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono mt-1">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{edu.institution}</span>
                  </div>
                </div>

                {/* GPA / Marks Highlight */}
                <div className="inline-block px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-bold">
                  {edu.gpa}
                </div>

                {/* Honors & Roles */}
                {edu.honors && (
                  <div className="pt-2 border-t border-slate-800/80 space-y-1.5">
                    <div className="text-[11px] font-mono font-semibold text-slate-400 flex items-center gap-1.5">
                      <Trophy className="w-3.5 h-3.5 text-amber-400" />
                      <span>ACHIEVEMENTS & POSITIONS:</span>
                    </div>
                    <p className="text-xs text-slate-300 font-sans leading-relaxed">
                      {edu.honors}
                    </p>
                  </div>
                )}

                {/* Key Coursework */}
                {edu.courses && edu.courses.length > 0 && (
                  <div className="pt-3 border-t border-slate-800/80 space-y-2">
                    <div className="text-[11px] font-mono font-semibold text-slate-400 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                      <span>KEY COURSEWORK:</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.courses.map((course, cIdx) => (
                        <span
                          key={cIdx}
                          className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 text-[10px] font-mono border border-slate-800"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
