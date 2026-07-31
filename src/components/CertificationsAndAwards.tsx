import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { 
  Award, 
  CheckCircle, 
  Cloud, 
  Database, 
  ExternalLink, 
  Trophy, 
  Sparkles 
} from 'lucide-react';
import { playCyberSound } from '../utils/audio';

export const CertificationsAndAwards: React.FC = () => {
  return (
    <section className="py-20 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Hackathon Wins & Awards Section */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-amber-400 font-mono text-xs tracking-widest uppercase bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-md mb-3">
                <Trophy className="w-3.5 h-3.5" />
                <span>COMPETITIONS & HONORS</span>
              </div>
              <h2 className="font-syne text-3xl sm:text-5xl font-extrabold text-slate-100">
                Hackathon Victory <span className="gradient-text-shimmer">& Awards</span>
              </h2>
            </div>
            <p className="text-slate-400 text-sm max-w-md font-mono">
              Recognized nationally for building high-impact AI prototypes under strict time constraints.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {portfolioData.awards.map((award) => (
              <div
                key={award.id}
                onMouseEnter={() => playCyberSound('hover')}
                className="glass-panel p-6 rounded-3xl border border-slate-800 hover:border-amber-500/40 transition-all duration-300 space-y-4 flex flex-col justify-between group shadow-xl"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-amber-400 font-bold bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-md uppercase">
                      {award.place}
                    </span>
                    <span className="text-xs font-mono text-slate-400">{award.date}</span>
                  </div>

                  <h3 className="font-syne text-lg font-bold text-slate-100 group-hover:text-amber-300 transition-colors">
                    {award.title}
                  </h3>

                  <div className="text-xs font-mono text-cyan-400 font-semibold">
                    {award.event}
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {award.description}
                  </p>
                </div>

                {award.prize && (
                  <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>PRIZE: {award.prize}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Section */}
        <div>
          <div className="mb-10">
            <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-widest uppercase bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-md mb-3">
              <Award className="w-3.5 h-3.5" />
              <span>VERIFIED CREDENTIALS</span>
            </div>
            <h2 className="font-syne text-3xl sm:text-4xl font-bold text-slate-100">
              Professional <span className="gradient-text-shimmer">Certifications</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolioData.certifications.map((cert) => (
              <div
                key={cert.id}
                onMouseEnter={() => playCyberSound('hover')}
                className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 space-y-3 flex flex-col justify-between group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Award className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-mono text-slate-400">{cert.date}</span>
                  </div>

                  <h4 className="font-syne text-sm font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                    {cert.title}
                  </h4>

                  <div className="text-[11px] font-mono text-cyan-400">
                    {cert.issuer}
                  </div>

                  <div className="flex flex-wrap gap-1 pt-2">
                    {cert.skills.map((skill) => (
                      <span key={skill} className="text-[9px] font-mono bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded border border-slate-800">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playCyberSound('click')}
                    className="pt-2 text-[11px] font-mono text-slate-400 hover:text-cyan-300 flex items-center gap-1 transition-colors border-t border-slate-800/80"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
