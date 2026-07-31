import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { 
  Brain, 
  Cpu, 
  Database, 
  Cloud, 
  Code, 
  Sparkles, 
  CheckCircle2, 
  BarChart2, 
  Flame,
  Search
} from 'lucide-react';
import { playCyberSound } from '../utils/audio';

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const currentCategoryData = portfolioData.skills[activeCategory];

  // Competency Radar Dataset (Reflects Nivetha's AI & DS Background)
  const radarMetrics = [
    { label: "Deep Learning (CNN/LSTM)", score: 92, category: "AI Models" },
    { label: "Java (NPTEL Gold)", score: 95, category: "Core Software" },
    { label: "Python & Data Science", score: 90, category: "Analytics" },
    { label: "Healthcare AI & Triage", score: 88, category: "GenAI/ML App" },
    { label: "Machine Learning", score: 88, category: "Algorithms" },
    { label: "SQL & Web Dev", score: 85, category: "Databases & UI" },
  ];

  // Helper to get radar SVG polygon points
  const getRadarPoints = (metrics: typeof radarMetrics, scale = 1) => {
    const total = metrics.length;
    const center = 150;
    const maxRadius = 110;

    return metrics.map((m, i) => {
      const angle = (Math.PI * 2 / total) * i - Math.PI / 2;
      const radius = (m.score / 100) * maxRadius * scale;
      const x = center + radius * Math.cos(angle);
      const y = center + radius * Math.sin(angle);
      return `${x},${y}`;
    }).join(' ');
  };

  const filteredSkills = searchQuery.trim() === ''
    ? currentCategoryData.skills
    : currentCategoryData.skills.filter(s => 
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      );

  return (
    <section id="skills" className="py-20 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-widest uppercase bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-md mb-3">
              <Cpu className="w-3.5 h-3.5" />
              <span>CORE TECHNICAL COMPETENCIES</span>
            </div>
            <h2 className="font-syne text-3xl sm:text-5xl font-extrabold text-slate-100">
              Skills & <span className="gradient-text-shimmer">Domain Mastery</span>
            </h2>
          </div>
          <p className="text-slate-400 text-sm max-w-md font-mono">
            Comprehensive proficiency breakdown across GenAI architectures, distributed data engineering, and low-latency inference pipelines.
          </p>
        </div>

        {/* Main 2-Column Layout: Radar + Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Interactive Competency Radar */}
          <div className="lg:col-span-5 glass-panel rounded-3xl p-6 border border-slate-800 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-cyan-300">
                <BarChart2 className="w-4 h-4 text-cyan-400" />
                <span>COMPETENCY RADAR DIAGRAM</span>
              </div>
              <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded font-bold">
                6 CORE METRICS
              </span>
            </div>

            {/* Clear Vector Radar Chart */}
            <div className="relative w-full aspect-square max-w-[340px] mx-auto flex items-center justify-center py-2">
              <svg viewBox="0 0 320 320" className="w-full h-full drop-shadow-[0_0_20px_rgba(6,182,212,0.25)] overflow-visible">
                
                {/* Concentric Grid Rings */}
                {[0.25, 0.5, 0.75, 1].map((scale, idx) => (
                  <g key={idx}>
                    <polygon
                      points={getRadarPoints(radarMetrics.map(m => ({ ...m, score: 100 })), scale)}
                      fill="none"
                      stroke={idx === 3 ? "rgba(6, 182, 212, 0.5)" : "rgba(255, 255, 255, 0.12)"}
                      strokeWidth={idx === 3 ? "1.5" : "1"}
                      strokeDasharray={scale === 1 ? 'none' : '3,3'}
                    />
                  </g>
                ))}

                {/* Radial Axis Lines */}
                {radarMetrics.map((_, i) => {
                  const angle = (Math.PI * 2 / radarMetrics.length) * i - Math.PI / 2;
                  const x = 160 + 110 * Math.cos(angle);
                  const y = 160 + 110 * Math.sin(angle);
                  return (
                    <line
                      key={i}
                      x1="160"
                      y1="160"
                      x2={x}
                      y2={y}
                      stroke="rgba(56, 189, 248, 0.25)"
                      strokeWidth="1.5"
                    />
                  );
                })}

                {/* Main Glowing Radar Polygon */}
                <polygon
                  points={radarMetrics.map((m, i) => {
                    const angle = (Math.PI * 2 / radarMetrics.length) * i - Math.PI / 2;
                    const radius = (m.score / 100) * 110;
                    const x = 160 + radius * Math.cos(angle);
                    const y = 160 + radius * Math.sin(angle);
                    return `${x},${y}`;
                  }).join(' ')}
                  fill="url(#radarGradient)"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                  className="transition-all duration-700 ease-out"
                />

                {/* SVG Gradient Definition */}
                <defs>
                  <linearGradient id="radarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.5" />
                    <stop offset="50%" stopColor="#6366f1" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.4" />
                  </linearGradient>
                </defs>

                {/* Glowing Outer Point Markers */}
                {radarMetrics.map((m, i) => {
                  const angle = (Math.PI * 2 / radarMetrics.length) * i - Math.PI / 2;
                  const radius = (m.score / 100) * 110;
                  const x = 160 + radius * Math.cos(angle);
                  const y = 160 + radius * Math.sin(angle);
                  return (
                    <g key={i}>
                      <circle
                        cx={x}
                        cy={y}
                        r="6"
                        fill="#38bdf8"
                        opacity="0.3"
                        className="animate-ping"
                      />
                      <circle
                        cx={x}
                        cy={y}
                        r="4"
                        fill="#38bdf8"
                        stroke="#020617"
                        strokeWidth="2"
                      />
                    </g>
                  );
                })}

                {/* Axis Text Labels */}
                {radarMetrics.map((m, i) => {
                  const angle = (Math.PI * 2 / radarMetrics.length) * i - Math.PI / 2;
                  const labelRadius = 138;
                  const x = 160 + labelRadius * Math.cos(angle);
                  const y = 160 + labelRadius * Math.sin(angle);
                  return (
                    <text
                      key={i}
                      x={x}
                      y={y}
                      fill="#e2e8f0"
                      fontSize="9.5"
                      fontWeight="bold"
                      fontFamily="JetBrains Mono, monospace"
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      {m.label}
                    </text>
                  );
                })}
              </svg>
            </div>

            {/* Clear Score Breakdown Progress Bars */}
            <div className="space-y-2.5 pt-2 border-t border-slate-800">
              <div className="text-[11px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
                COMPETENCY MATRIX
              </div>
              {radarMetrics.map((m, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-300 font-medium">{m.label}</span>
                    <span className="text-cyan-400/80 font-semibold">{m.category}</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <div 
                      className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 rounded-full"
                      style={{ width: `${m.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Categorized Skill Matrix */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Category Selector Tabs */}
            <div className="flex flex-wrap gap-2">
              {portfolioData.skills.map((cat, idx) => (
                <button
                  key={cat.name}
                  onClick={() => {
                    playCyberSound('click');
                    setActiveCategory(idx);
                  }}
                  className={`px-4 py-2.5 rounded-xl font-mono text-xs font-semibold flex items-center gap-2 transition-all ${
                    activeCategory === idx
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                      : 'glass-panel text-slate-300 hover:text-slate-100 hover:border-slate-700'
                  }`}
                >
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>

            {/* Filter Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search skills or frameworks (e.g., PyTorch, vLLM, Spark)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            {/* Skills List */}
            <div className="space-y-4">
              {filteredSkills.map((skill) => (
                <div
                  key={skill.name}
                  onMouseEnter={() => playCyberSound('hover')}
                  className="glass-panel p-4 rounded-2xl border border-slate-800/80 hover:border-cyan-500/30 transition-all duration-200 space-y-2 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-syne font-bold text-sm text-slate-100 group-hover:text-cyan-300 transition-colors">
                        {skill.name}
                      </span>
                      {skill.isHot && (
                        <span className="text-[9px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 px-1.5 py-0.2 rounded flex items-center gap-0.5">
                          <Flame className="w-3 h-3 text-amber-400" /> HOT TECH
                        </span>
                      )}
                    </div>
                    <div className="font-mono text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-md">
                      Advanced
                    </div>
                  </div>

                  {/* Proficiency Bar */}
                  <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                    <div
                      style={{ width: `${skill.level}%` }}
                      className="bg-gradient-to-r from-cyan-500 via-indigo-500 to-emerald-400 h-full transition-all duration-1000 ease-out"
                    />
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {skill.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
