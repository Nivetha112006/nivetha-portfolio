import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { 
  Sparkles, 
  Github, 
  ExternalLink, 
  FileText, 
  Layers, 
  CheckCircle
} from 'lucide-react';
import { playCyberSound } from '../utils/audio';

export const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-widest uppercase bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-md mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>PRODUCTION & RESEARCH PROJECTS</span>
            </div>
            <h2 className="font-syne text-3xl sm:text-5xl font-extrabold text-slate-100">
              Featured <span className="gradient-text-shimmer">AI & Data Systems</span>
            </h2>
          </div>
          <p className="text-slate-400 text-sm max-w-md font-mono">
            Explore Nivetha's engineering projects, deep learning architectures, and open-source codebases directly on GitHub.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioData.projects.map((project) => (
            <div
              key={project.id}
              onMouseEnter={() => playCyberSound('hover')}
              className="glass-panel rounded-2xl p-6 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group shadow-xl hover:shadow-cyan-950/20"
            >
              <div>
                {/* Top Badge Row */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-md uppercase font-semibold">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="text-[10px] font-mono text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded flex items-center gap-1 font-semibold">
                      <Sparkles className="w-3 h-3 text-amber-400" /> FEATURED
                    </span>
                  )}
                </div>

                {/* Project Title */}
                <h3 className="font-syne text-xl font-bold text-slate-100 group-hover:text-cyan-300 transition-colors mb-2">
                  {project.title}
                </h3>

                {/* Short Description */}
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                  {project.shortDescription}
                </p>

                {/* Impact Metrics Badges */}
                <div className="space-y-1.5 mb-5 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                    KEY PERFORMANCE IMPACT
                  </div>
                  {project.impactMetrics.map((metric, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-medium">
                      <CheckCircle className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                      <span>{metric}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800 text-[11px] font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons: VIEW ON GITHUB */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center gap-3">
                <a
                  href={project.githubUrl || portfolioData.personal.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playCyberSound('click')}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_20px_rgba(6,182,212,0.5)]"
                >
                  <Github className="w-4 h-4" />
                  <span>VIEW ON GITHUB</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-auto opacity-80" />
                </a>

                {project.paperUrl && (
                  <a
                    href={project.paperUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playCyberSound('click')}
                    title="View Paper / Repository"
                    className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                  </a>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>

    </section>
  );
};
