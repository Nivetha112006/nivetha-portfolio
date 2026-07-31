import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { 
  BookOpen, 
  ExternalLink, 
  FileText, 
  Copy, 
  Check, 
  Quote, 
  Award 
} from 'lucide-react';
import { playCyberSound } from '../utils/audio';

export const ResearchPublications: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyCitation = (pub: typeof portfolioData.publications[0]) => {
    playCyberSound('click');
    const citationText = `${pub.authors.join(', ')} (${pub.date}). "${pub.title}". ${pub.venue}. DOI: ${pub.doi || 'N/A'}`;
    navigator.clipboard.writeText(citationText);
    setCopiedId(pub.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <section id="publications" className="py-20 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-widest uppercase bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-md mb-3">
              <BookOpen className="w-3.5 h-3.5" />
              <span>ACADEMIC RESEARCH & PUBLICATIONS</span>
            </div>
            <h2 className="font-syne text-3xl sm:text-5xl font-extrabold text-slate-100">
              Peer-Reviewed <span className="gradient-text-shimmer">Papers & Insights</span>
            </h2>
          </div>
          <p className="text-slate-400 text-sm max-w-md font-mono">
            Presented research papers at National Level Symposia in AI-driven Healthcare and Disease Prediction.
          </p>
        </div>

        {/* Papers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioData.publications.map((pub) => (
            <div
              key={pub.id}
              onMouseEnter={() => playCyberSound('hover')}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between space-y-4 group shadow-xl"
            >
              <div className="space-y-3">
                {/* Venue Badge */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-cyan-400 font-semibold bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-md">
                    {pub.venue} ({pub.date})
                  </span>
                  <div className="flex items-center gap-1 text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">
                    <Quote className="w-3 h-3 text-cyan-400" />
                    <span>{pub.citations} Citations</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-syne text-xl font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                  {pub.title}
                </h3>

                {/* Authors */}
                <div className="text-xs font-mono text-slate-400">
                  <span className="text-slate-500">Authors:</span>{' '}
                  {pub.authors.map((author, i) => (
                    <span key={i} className={author.includes('Nivetha') ? 'text-cyan-300 font-bold underline' : ''}>
                      {author}{i < pub.authors.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                </div>

                {/* Abstract */}
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 leading-relaxed font-mono">
                  <span className="text-cyan-400 font-bold block mb-1">ABSTRACT:</span>
                  {pub.abstract}
                </div>
              </div>

              {/* Action Links */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <button
                  onClick={() => handleCopyCitation(pub)}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-xs font-mono text-slate-300 hover:text-cyan-300 flex items-center gap-1.5 transition-all"
                >
                  {copiedId === pub.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-bold">Citation Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Copy Citation</span>
                    </>
                  )}
                </button>

                {pub.pdfUrl && (
                  <a
                    href={pub.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playCyberSound('click')}
                    className="px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold flex items-center gap-1.5 transition-all"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>READ PAPER</span>
                    <ExternalLink className="w-3 h-3" />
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
