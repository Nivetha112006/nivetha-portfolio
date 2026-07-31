import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { 
  FileText, 
  Download, 
  Sparkles, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Code2, 
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  CheckCircle,
  BookOpen
} from 'lucide-react';
import { playCyberSound } from '../utils/audio';

interface ResumeSectionProps {
  onOpenResumeModal: () => void;
  onOpenContact: () => void;
}

export const ResumeSection: React.FC<ResumeSectionProps> = ({
  onOpenResumeModal,
  onOpenContact,
}) => {
  const handlePrint = () => {
    playCyberSound('click');
    window.print();
  };

  return (
    <section id="resume" className="py-20 relative bg-slate-950/80 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-slate-800 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-widest uppercase bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-md mb-3">
              <FileText className="w-3.5 h-3.5" />
              <span>CURRICULUM VITAE</span>
            </div>
            <h2 className="font-syne text-3xl sm:text-5xl font-extrabold text-slate-100">
              Interactive <span className="gradient-text-shimmer">Resume</span>
            </h2>
            <p className="text-slate-400 text-sm font-mono mt-2">
              B.Tech AI & DS • CGPA 8.19 • V.S.B. Engineering College, Karur
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handlePrint}
              className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono text-xs font-bold flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)]"
            >
              <Download className="w-4 h-4" />
              <span>DOWNLOAD RESUME (PDF)</span>
            </button>

            <button
              onClick={() => {
                playCyberSound('open');
                onOpenResumeModal();
              }}
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 font-mono text-xs font-semibold flex items-center gap-2 transition-all"
            >
              <ExternalLink className="w-4 h-4 text-cyan-400" />
              <span>FULL TAILORED VIEW</span>
            </button>
          </div>
        </div>

        {/* Embedded Resume Container Card */}
        <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-slate-800/90 shadow-2xl space-y-10">
          
          {/* Personal & Contact Banner */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 rounded-2xl bg-slate-900/80 border border-slate-800 font-mono text-xs">
            <div className="space-y-1">
              <div className="text-xl font-bold font-syne text-slate-100">
                {portfolioData.personal.fullName}
              </div>
              <div className="text-cyan-400 font-semibold">
                {portfolioData.personal.title} — {portfolioData.personal.headline}
              </div>
              <div className="text-slate-400 flex items-center gap-2 pt-1">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>{portfolioData.personal.location}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 text-slate-300">
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                <div className="text-[10px] text-slate-400 uppercase flex items-center gap-1">
                  <Mail className="w-3 h-3 text-cyan-400" /> Email
                </div>
                <div className="font-bold text-cyan-300 select-all">
                  {portfolioData.personal.email}
                </div>
              </div>

              {portfolioData.personal.phone && (
                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                  <div className="text-[10px] text-slate-400 uppercase flex items-center gap-1">
                    <Phone className="w-3 h-3 text-cyan-400" /> Phone
                  </div>
                  <div className="font-bold text-slate-100 select-all">
                    {portfolioData.personal.phone}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Executive Summary */}
          <div className="space-y-3">
            <h3 className="font-syne text-sm font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <Sparkles className="w-4 h-4 text-cyan-400" /> Professional Summary
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed font-sans">
              {portfolioData.personal.summary}
            </p>
          </div>

          {/* Education */}
          <div className="space-y-4">
            <h3 className="font-syne text-sm font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <GraduationCap className="w-4 h-4 text-cyan-400" /> Education Background
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {portfolioData.education.map((edu, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-100 text-sm">{edu.degree}</h4>
                      <div className="text-slate-400 text-xs font-mono">{edu.institution}</div>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono text-[11px] font-bold">
                      CGPA: {edu.gpa}
                    </span>
                  </div>
                  <div className="text-slate-400 font-mono text-xs flex justify-between pt-1">
                    <span>Batch: {edu.period}</span>
                    <span className="text-emerald-400">{edu.honors}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-4">
            <h3 className="font-syne text-sm font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <Briefcase className="w-4 h-4 text-cyan-400" /> Industry & Virtual Experience
            </h3>
            <div className="space-y-4">
              {portfolioData.experiences.map((exp) => (
                <div key={exp.id} className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3 font-mono text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-slate-800/80 pb-2">
                    <div>
                      <span className="font-bold text-slate-100 text-sm">{exp.role}</span>
                      <span className="text-cyan-400 ml-2">@ {exp.company}</span>
                    </div>
                    <span className="text-slate-400 text-[11px]">{exp.period}</span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1.5 text-slate-300 font-sans text-xs">
                    {exp.bulletPoints.map((bp, bIdx) => (
                      <li key={bIdx}>{bp}</li>
                    ))}
                  </ul>
                  <div className="pt-2 flex flex-wrap gap-2">
                    {exp.skillsUsed.map((tech, tIdx) => (
                      <span key={tIdx} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px]">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Engineering Projects */}
          <div className="space-y-4">
            <h3 className="font-syne text-sm font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <Code2 className="w-4 h-4 text-cyan-400" /> Featured Engineering Projects
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
              {portfolioData.projects.map((proj) => (
                <div key={proj.id} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="font-bold text-slate-100 text-sm">{proj.title}</div>
                    <p className="text-slate-300 font-sans text-xs line-clamp-3">
                      {proj.shortDescription}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                    <span className="text-emerald-400 font-bold">{proj.impactMetrics[0]}</span>
                    <a
                      href={proj.githubUrl || portfolioData.personal.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-cyan-400 hover:underline flex items-center gap-1 font-bold"
                    >
                      GitHub <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Awards */}
          <div className="space-y-4">
            <h3 className="font-syne text-sm font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <Award className="w-4 h-4 text-cyan-400" /> Certifications & Honors
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 font-mono text-xs">
              {portfolioData.certifications.map((cert) => (
                <div key={cert.id} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                  <div className="font-bold text-slate-100">{cert.title}</div>
                  <div className="text-slate-400 text-[11px]">{cert.issuer} ({cert.date})</div>
                  <div className="text-cyan-400 text-[10px]">{cert.skills.join(' • ')}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Prompt Footer */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-slate-900 to-indigo-950/40 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
            <div>
              <div className="text-slate-100 font-bold text-sm font-syne">
                Interested in recruiting Nivetha V?
              </div>
              <div className="text-slate-400">
                Open for Entry-Level AI/ML Engineer, Data Science, and Developer roles.
              </div>
            </div>
            <button
              onClick={() => {
                playCyberSound('click');
                onOpenContact();
              }}
              className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold whitespace-nowrap transition-all shadow-lg shadow-cyan-500/20"
            >
              SEND EMAIL TO NIVETHA
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
