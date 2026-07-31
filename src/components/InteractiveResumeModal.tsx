import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { 
  FileText, 
  X, 
  Download, 
  Copy, 
  Check, 
  Sparkles, 
  Sliders, 
  Printer,
  Code2,
  ExternalLink,
  Award,
  GraduationCap,
  Briefcase
} from 'lucide-react';
import { playCyberSound } from '../utils/audio';

interface InteractiveResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InteractiveResumeModal: React.FC<InteractiveResumeModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [viewMode, setViewMode] = useState<'official-document' | 'interactive' | 'json'>('official-document');
  const [copiedJson, setCopiedJson] = useState(false);
  const [jsonText, setJsonText] = useState(JSON.stringify(portfolioData, null, 2));

  if (!isOpen) return null;

  const handlePrint = () => {
    playCyberSound('click');
    window.print();
  };

  const handleCopyJson = () => {
    playCyberSound('click');
    navigator.clipboard.writeText(JSON.stringify(portfolioData, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-xl animate-fade-in print:p-0 print:bg-white print:fixed print:inset-0 print:z-[9999]">
      <div className="glass-panel w-full max-w-4xl h-[94vh] rounded-3xl border border-cyan-500/30 p-4 sm:p-6 flex flex-col justify-between relative shadow-2xl print:h-auto print:max-w-none print:w-full print:rounded-none print:border-none print:p-0 print:shadow-none print:bg-white print:text-black">
        
        {/* Top Controls Bar (Hidden in Print) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800 print:hidden">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-syne font-bold text-base sm:text-lg text-slate-100">
                Nivetha V — Curriculum Vitae / Resume PDF
              </h3>
              <p className="text-[10px] font-mono text-slate-400">
                OFFICIAL RESUME DOCUMENT • READY FOR PRINT & PDF EXPORT
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex rounded-xl bg-slate-900 border border-slate-800 p-1 font-mono text-xs">
              <button
                onClick={() => {
                  playCyberSound('click');
                  setViewMode('official-document');
                }}
                className={`px-3 py-1 rounded-lg transition-all ${
                  viewMode === 'official-document'
                    ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Document View
              </button>
              <button
                onClick={() => {
                  playCyberSound('click');
                  setViewMode('interactive');
                }}
                className={`px-3 py-1 rounded-lg transition-all ${
                  viewMode === 'interactive'
                    ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Interactive View
              </button>
            </div>

            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono text-xs font-bold flex items-center gap-1.5 transition-all shadow-lg shadow-cyan-500/20"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>DOWNLOAD / PRINT PDF</span>
            </button>

            <button
              onClick={() => {
                playCyberSound('click');
                onClose();
              }}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Scroll Container */}
        <div className="flex-1 overflow-y-auto my-3 pr-1 sm:pr-2 font-sans print:overflow-visible print:my-0 print:p-0">
          
          {viewMode === 'official-document' && (
            /* Printable PDF Document Format (Exact Replica of Uploaded Paper CV with Photo) */
            <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-10 max-w-3xl mx-auto shadow-2xl font-serif leading-relaxed border border-slate-200 print:shadow-none print:border-none print:p-0 print:max-w-none print:w-full">
              
              {/* PDF Document Header */}
              <div className="border-b-2 border-slate-900 pb-4 mb-4">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 font-sans">
                  NIVETHA V <span className="text-slate-700 text-lg font-normal">B.Tech. - AI&DS</span>
                </h1>
                
                <div className="mt-2 text-xs font-sans text-slate-800 space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span>📞</span>
                    <span>+91 8122596623</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span>✉️</span>
                    <a href="mailto:nivethav535@gmail.com" className="text-blue-800 underline font-medium">nivethav535@gmail.com</a>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span>🔗</span>
                    <a href="https://www.linkedin.com/in/nivetha-v-3004062a5/" target="_blank" rel="noreferrer" className="text-blue-800 underline font-medium">https://www.linkedin.com/in/nivetha-v-3004062a5/</a>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span>⚡</span>
                    <a href="https://leetcode.com/u/Nivetha_Vijayakumar/" target="_blank" rel="noreferrer" className="text-blue-800 underline font-medium">https://leetcode.com/u/Nivetha_Vijayakumar/</a>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span>💻</span>
                    <a href="https://github.com/Nivetha112006" target="_blank" rel="noreferrer" className="text-blue-800 underline font-medium">https://github.com/Nivetha112006</a>
                  </div>
                </div>
              </div>

              {/* CAREER OBJECTIVE */}
              <div className="mb-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-1.5 font-sans">
                  CAREER OBJECTIVE
                </h2>
                <p className="text-xs text-slate-800 leading-normal text-justify">
                  To obtain an entry-level engineering position where I can utilize my technical knowledge, communication skills, and problem-solving abilities to contribute to organizational objectives while gaining practical experience and advancing my professional career through continuous learning and innovation.
                </p>
              </div>

              {/* EDUCATIONAL QUALIFICATION */}
              <div className="mb-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-1.5 font-sans">
                  EDUCATIONAL QUALIFICATION
                </h2>
                <ol className="list-decimal pl-4 text-xs text-slate-800 space-y-1">
                  <li>
                    <strong>B.Tech. in AI&DS</strong> from V.S.B. Engineering College, Karur, with the <strong>CGPA of 8.19</strong> upto my VI semester (batch 2023-2027).
                  </li>
                  <li>
                    <strong>HSC</strong> from S. D. Sion Matric Higher Secondary School, Boothangudi, with <strong>73%</strong>, 2023.
                  </li>
                  <li>
                    <strong>SSLC</strong> from S. D. Sion Matric Higher Secondary School, Boothangudi, (Covid Batch), 2021.
                  </li>
                </ol>
              </div>

              {/* ACHIEVEMENTS */}
              <div className="mb-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-1.5 font-sans">
                  ACHIEVEMENTS
                </h2>
                <ol className="list-decimal pl-4 text-xs text-slate-800 space-y-0.5">
                  <li><strong>State-Level Throwball Player</strong> – Represented my school in state-level throwball competitions.</li>
                  <li><strong>District Level Athletics Player</strong> During my School years.</li>
                </ol>
              </div>

              {/* POSITION HELD */}
              <div className="mb-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-1.5 font-sans">
                  POSITION HELD
                </h2>
                <ol className="list-decimal pl-4 text-xs text-slate-800 space-y-0.5">
                  <li>Hostel Sports Day Coordinator in my College Days.</li>
                  <li>Coding Club Volunteer in my College Days.</li>
                </ol>
              </div>

              {/* PAPER PRESENTATION */}
              <div className="mb-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-1.5 font-sans">
                  PAPER PRESENTATION
                </h2>
                <ol className="list-decimal pl-4 text-xs text-slate-800 space-y-0.5">
                  <li>
                    <strong>“AI Powered Healthcare Symptoms Analyses”</strong> - National Level Symposium at Kongunadu College of Engineering and Technology [Autonomous], Namakkal - Trichy Main Road, 2025 <strong>(Second Price)</strong>.
                  </li>
                </ol>
              </div>

              {/* PROJECTS */}
              <div className="mb-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-1.5 font-sans">
                  PROJECTS
                </h2>
                <ol className="list-decimal pl-4 text-xs text-slate-800 space-y-1">
                  <li>
                    <strong>“Placement AI - Corporate Placement Prep Platform”</strong>- Developed Placement AI, an AI-powered platform for end-to-end placement preparation and performance analysis.
                  </li>
                  <li>
                    <strong>“Detecting Violence in Video using CNN and LSTM”</strong> - Developed a CNN-LSTM deep learning model for detecting and classifying violent and non-violent activities in surveillance videos. (2026)
                  </li>
                  <li>
                    <strong>“AI Powered Healthcare Symptoms Analyses”</strong>- Developed an AI-based healthcare application for symptom-based disease prediction and severity classification (Mild, Moderate, and Critical).(2025)
                  </li>
                </ol>
              </div>

              {/* ONLINE CERTIFICATION COURSES */}
              <div className="mb-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-1.5 font-sans">
                  ONLINE CERTIFICATION COURSES
                </h2>
                <ol className="list-decimal pl-4 text-xs text-slate-800 space-y-0.5">
                  <li><strong>“Introduction to IoT and Digital Transformation”</strong>- NASSCOM, March 2026.</li>
                  <li><strong>“Data Visualization in Microsoft PowerPoint”</strong>- Coursera, December 2025.</li>
                  <li><strong>“Programming in Java”</strong> - NPTEL, Jul-Oct 2025 <strong>(Gold Batch)</strong>.</li>
                </ol>
              </div>

              {/* INTERNSHIP */}
              <div className="mb-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-1.5 font-sans">
                  INTERNSHIP
                </h2>
                <ol className="list-decimal pl-4 text-xs text-slate-800 space-y-0.5">
                  <li>
                    <strong>“Virtual Internship 6.0 (B4-5): Development of AI Model to Predict Football Player Transfer Prices using Different Data Sources”</strong> - Infosys Springboard, October 6, 2025 to December 10, 2025.
                  </li>
                </ol>
              </div>

              {/* TECHNICAL SKILLS */}
              <div className="mb-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-1.5 font-sans">
                  TECHNICAL SKILLS
                </h2>
                <p className="text-xs text-slate-800 pl-1">
                  Java, Python, HTML, CSS, JavaScript, SQL.
                </p>
              </div>

              {/* LANGUAGES KNOWN */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-1.5 font-sans">
                  LANGUAGES KNOWN
                </h2>
                <p className="text-xs text-slate-800 pl-1">
                  Tamil, English.
                </p>
              </div>

            </div>
          )}

          {viewMode === 'interactive' && (
            /* Interactive Dark Mode View */
            <div className="space-y-6 text-slate-200">
              <div className="border-b border-slate-800 pb-4 space-y-2">
                <h1 className="font-syne text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
                  {portfolioData.personal.fullName}
                </h1>
                <div className="text-cyan-400 font-mono text-xs sm:text-sm font-semibold">
                  {portfolioData.personal.title} — {portfolioData.personal.headline}
                </div>
                <div className="text-xs font-mono text-slate-400 flex flex-wrap gap-x-4 gap-y-1 pt-1">
                  <span>Phone: {portfolioData.personal.phone}</span>
                  <span>Email: {portfolioData.personal.email}</span>
                  <span>Location: {portfolioData.personal.location}</span>
                  <span>GitHub: github.com/Nivetha112006</span>
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="font-syne text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" /> Career Objective
                </h2>
                <p className="text-xs leading-relaxed text-slate-300 font-sans">
                  {portfolioData.personal.summary}
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="font-syne text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-cyan-400" /> Educational Qualification
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                  {portfolioData.education.map((edu, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                      <div className="font-bold text-slate-100">{edu.degree}</div>
                      <div className="text-slate-400 text-[11px]">{edu.institution}</div>
                      <div className="text-cyan-400 text-[11px]">CGPA / Marks: {edu.gpa}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="font-syne text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-cyan-400" /> Featured Projects
                </h2>
                <div className="space-y-2 font-mono text-xs">
                  {portfolioData.projects.map((proj) => (
                    <div key={proj.id} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex justify-between items-center gap-2">
                      <div>
                        <div className="font-bold text-slate-100">{proj.title}</div>
                        <div className="text-slate-400 text-[11px] font-sans">{proj.shortDescription}</div>
                      </div>
                      <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="text-cyan-400 font-bold hover:underline flex items-center gap-1 text-[11px] whitespace-nowrap">
                        GitHub <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {viewMode === 'json' && (
            <div className="space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between text-slate-400 text-[10px]">
                <span>RAW JSON RESUME SCHEMA</span>
                <button
                  onClick={handleCopyJson}
                  className="px-3 py-1 bg-slate-900 border border-slate-800 text-cyan-300 rounded flex items-center gap-1"
                >
                  {copiedJson ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedJson ? 'Copied JSON!' : 'Copy JSON'}</span>
                </button>
              </div>
              <textarea
                value={jsonText}
                onChange={(e) => setJsonText(e.target.value)}
                rows={22}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-cyan-300 font-mono text-xs focus:outline-none"
              />
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

