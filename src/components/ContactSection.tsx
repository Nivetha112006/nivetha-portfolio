import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { 
  Mail, 
  Linkedin, 
  Github, 
  MapPin, 
  Phone, 
  Send, 
  CheckCircle, 
  Sparkles,
  Copy,
  Code2
} from 'lucide-react';
import { playCyberSound } from '../utils/audio';

export const ContactSection: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    roleType: 'Entry-Level AI/ML Engineer',
    message: ''
  });

  const triggerEmailDispatch = (customName?: string, customEmail?: string, customCompany?: string, customMsg?: string) => {
    const senderName = customName || formData.name || 'Recruiter / Visitor';
    const senderEmail = customEmail || formData.email || 'N/A';
    const company = customCompany || formData.company || 'N/A';
    const message = customMsg || formData.message || 'Hello Nivetha, I would like to get in touch with you regarding career opportunities.';

    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName} (${company})`);
    const body = encodeURIComponent(
      `Hi Nivetha,\n\nMy name is ${senderName} (${senderEmail}).\nCompany: ${company}\n\nMessage:\n${message}\n\n--\nSent from Portfolio Website`
    );
    return {
      mailto: `mailto:${portfolioData.personal.email}?subject=${subject}&body=${body}`,
      gmailWeb: `https://mail.google.com/mail/?view=cm&fs=1&to=${portfolioData.personal.email}&su=${subject}&body=${body}`
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playCyberSound('success');
    setFormSubmitted(true);
    const { gmailWeb, mailto } = triggerEmailDispatch();
    // Automatically open Gmail Web compose window
    const newWindow = window.open(gmailWeb, '_blank');
    if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
      // Fallback to mailto if popups are blocked
      window.location.href = mailto;
    }
  };

  const handleCopyEmail = () => {
    playCyberSound('click');
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    playCyberSound('click');
    if (portfolioData.personal.phone) {
      navigator.clipboard.writeText(portfolioData.personal.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <section id="contact" className="py-20 relative bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-widest uppercase bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-md">
            <Mail className="w-3.5 h-3.5" />
            <span>LET'S CONNECT</span>
          </div>
          <h2 className="font-syne text-3xl sm:text-5xl font-extrabold text-slate-100">
            Start a <span className="gradient-text-shimmer">Conversation</span>
          </h2>
          <p className="text-slate-400 text-sm font-mono">
            Open for Entry-Level AI/ML Engineer, Data Science, and Software Development roles.
          </p>
        </div>

        {/* 2-Column Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start max-w-6xl mx-auto">
          
          {/* Left Info Card */}
          <div className="lg:col-span-5 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
            <h3 className="font-syne text-xl font-bold text-slate-100">
              Direct Contact Details
            </h3>

            {/* Email Card */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="text-[10px] font-mono text-slate-400 uppercase">DIRECT EMAIL</div>
              <div className="flex items-center justify-between text-cyan-300 font-mono text-sm font-bold gap-2">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${portfolioData.personal.email}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline flex items-center gap-1.5"
                  title="Open in Gmail Web"
                >
                  <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{portfolioData.personal.email}</span>
                </a>
                <div className="flex items-center gap-1">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${portfolioData.personal.email}`}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playCyberSound('click')}
                    className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20 text-cyan-300 text-[10px] font-mono flex items-center gap-1"
                    title="Send via Gmail Web"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Gmail</span>
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                    title="Copy Email"
                  >
                    {copiedEmail ? <CheckCircle className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            {portfolioData.personal.phone && (
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="text-[10px] font-mono text-slate-400 uppercase">PHONE NUMBER</div>
                <div className="flex items-center justify-between text-slate-100 font-mono text-sm font-bold">
                  <span className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-cyan-400" />
                    {portfolioData.personal.phone}
                  </span>
                  <button
                    onClick={handleCopyPhone}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                    title="Copy Phone"
                  >
                    {copiedPhone ? <CheckCircle className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {/* Location Card */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1 font-mono text-xs">
              <div className="text-[10px] text-slate-400 uppercase">LOCATION & RELOCATION</div>
              <div className="text-slate-200 font-semibold flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span>Karur / Tamil Nadu, India • Open to Relocation & Remote</span>
              </div>
            </div>

            {/* Status Card */}
            <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 text-emerald-300 font-mono text-xs space-y-1">
              <div className="font-bold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>AVAILABILITY STATUS</span>
              </div>
              <div>Available for immediate entry-level hiring and internships.</div>
            </div>

            {/* Social Links */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => playCyberSound('click')}
                className="flex-1 min-w-[100px] py-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 font-mono text-xs flex items-center justify-center gap-2 transition-all"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={() => playCyberSound('click')}
                className="flex-1 min-w-[100px] py-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 font-mono text-xs flex items-center justify-center gap-2 transition-all"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
              {portfolioData.personal.leetcode && (
                <a
                  href={portfolioData.personal.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playCyberSound('click')}
                  className="flex-1 min-w-[100px] py-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-500/40 text-slate-300 hover:text-amber-300 font-mono text-xs flex items-center justify-center gap-2 transition-all"
                >
                  <Code2 className="w-4 h-4 text-amber-400" /> LeetCode
                </a>
              )}
            </div>

          </div>

          {/* Right Message Form */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800">
            {formSubmitted ? (
              <div className="py-8 text-center space-y-5 font-mono">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 mx-auto flex items-center justify-center">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-syne text-2xl font-bold text-slate-100">
                    Message Ready for Dispatch!
                  </h3>
                  <p className="text-xs text-slate-300 max-w-md mx-auto mt-1">
                    Your inquiry has been compiled for Nivetha V (<span className="text-cyan-400">nivethav535@gmail.com</span>). Choose your preferred dispatch channel:
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto pt-2">
                  <a
                    href={triggerEmailDispatch().mailto}
                    onClick={() => playCyberSound('click')}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/20"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open Email App</span>
                  </a>

                  <a
                    href={triggerEmailDispatch().gmailWeb}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playCyberSound('click')}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-400 text-cyan-300 font-bold text-xs flex items-center justify-center gap-2 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Open Gmail Web</span>
                  </a>
                </div>

                <div className="pt-3">
                  <button
                    onClick={() => {
                      playCyberSound('click');
                      setFormSubmitted(false);
                    }}
                    className="px-6 py-2 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 text-xs text-slate-400 hover:text-slate-200"
                  >
                    Edit Message / Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-400">YOUR NAME *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. HR / Tech Recruiter"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400">WORK EMAIL *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. hr@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400">COMPANY / ORGANIZATION</label>
                  <input
                    type="text"
                    placeholder="e.g. Tech Company / Startup / Recruiter"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400">MESSAGE *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Write a message to Nivetha..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)]"
                >
                  <Send className="w-4 h-4" />
                  <span>SEND EMAIL</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
