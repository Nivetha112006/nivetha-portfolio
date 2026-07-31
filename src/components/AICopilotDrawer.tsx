import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage } from '../types';
import { portfolioData } from '../data/portfolioData';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Copy, 
  Check, 
  RotateCcw,
  User,
  Zap,
  ArrowRight
} from 'lucide-react';
import { playCyberSound } from '../utils/audio';

interface AICopilotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

export const AICopilotDrawer: React.FC<AICopilotDrawerProps> = ({
  isOpen,
  onClose,
  onOpenContact,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: `Hello! I am Nivetha V's AI Recruiter Assistant. I can answer questions about her AI/ML background, LLM fine-tuning experience, PySpark pipeline engineering, research publications, or full-time availability. How can I assist your team today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedQuestions: [
        "Why hire Nivetha V for our team?",
        "What is her experience with LLMs & RAG?",
        "Tell me about her big data PySpark work",
        "Is she available for SF Bay Area or Remote roles?"
      ]
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [speechActive, setSpeechActive] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages, isTyping]);

  if (!isOpen) return null;

  // Smart local responder logic with fallback to server API if available
  const generateResponse = async (query: string) => {
    setIsTyping(true);
    playCyberSound('ai');

    const lower = query.toLowerCase();
    let replyText = "";
    let suggested: string[] = [];

    if (lower.includes('why hire') || lower.includes('strength') || lower.includes('top skill') || lower.includes('background')) {
      replyText = `Nivetha V is an outstanding B.Tech Artificial Intelligence & Data Science student at V.S.B. Engineering College, Karur (CGPA 8.19):
1. Deep Learning & Computer Vision: Built a CNN-LSTM video surveillance framework for real-time violence detection.
2. Healthcare AI Innovation: Developed an AI-powered healthcare symptom analysis & severity classification system (Mild, Moderate, Critical), winning 2nd Place at a National Level Symposium.
3. Industry Virtual Internship: Completed Infosys Springboard Virtual Internship 6.0 building AI transfer price prediction models for football players.
4. Core Proficiency: Java (NPTEL Gold Batch), Python, SQL, HTML, CSS, JavaScript, and Data Visualization.`;
      suggested = ["Tell me about her projects", "What certifications does she hold?"];
    } else if (lower.includes('project') || lower.includes('cnn') || lower.includes('lstm') || lower.includes('healthcare')) {
      replyText = `Nivetha's key engineering projects include:
• Detecting Violence in Video using CNN & LSTM (2026): A hybrid deep learning architecture combining spatial CNN feature extraction and temporal LSTM sequence modeling for video surveillance.
• AI Powered Healthcare Symptoms Analyses (2025): Symptom-based disease prediction and 3-tier severity classification system that won 2nd Prize at the National Symposium.
• Football Player Transfer Price Model (2025): Built during Infosys Springboard Virtual Internship 6.0 utilizing multi-source sports datasets.`;
      suggested = ["What certifications does she have?", "What is her education?"];
    } else if (lower.includes('certif') || lower.includes('course') || lower.includes('java') || lower.includes('nptel')) {
      replyText = `Nivetha holds notable certifications:
• Programming in Java (Gold Batch) — NPTEL (Jul-Oct 2025)
• Introduction to IoT and Digital Transformation — NASSCOM (March 2026)
• Data Visualization in Microsoft PowerPoint — Coursera (December 2025)
• Virtual Internship 6.0 AI Model Development — Infosys Springboard (Oct-Dec 2025)`;
      suggested = ["Tell me about her education", "Contact Nivetha"];
    } else if (lower.includes('education') || lower.includes('college') || lower.includes('cgpa')) {
      replyText = `Nivetha is pursuing her B.Tech in AI & DS at V.S.B. Engineering College, Karur (2023-2027) with an 8.19 CGPA up to VI semester. She completed HSC at S.D. Sion Matric Higher Secondary School with 73% (2023). She also served as Hostel Sports Day Coordinator and Coding Club Volunteer.`;
      suggested = ["Why hire Nivetha?", "Contact Nivetha"];
    } else if (lower.includes('available') || lower.includes('role') || lower.includes('location') || lower.includes('contact')) {
      replyText = `Nivetha is open for Entry-Level AI/ML Engineer, Data Science Analyst, and Software Developer roles in Karur, Tamil Nadu, across India, and Remote positions. You can contact her at +91 8122596623 or email nivethav535@gmail.com!`;
      suggested = ["Send Inquiry Now", "View Resume (PDF)"];
    } else {
      replyText = `Nivetha V is a B.Tech AI & DS student (8.19 CGPA) with expertise in Java (NPTEL Gold Batch), Python, SQL, CNN-LSTM models, and Healthcare ML analytics. She completed the Infosys Springboard Virtual Internship 6.0 and won 2nd Place at a National Level Symposium.`;
      suggested = ["Why hire Nivetha?", "Tell me about her projects", "Contact Nivetha"];
    }

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now()}`,
          sender: 'ai',
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestedQuestions: suggested
        }
      ]);
      setIsTyping(false);
      playCyberSound('success');
    }, 1000);
  };

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    playCyberSound('click');
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    generateResponse(query);
  };

  const handleSpeak = (text: string) => {
    if ('speechSynthesis' in window) {
      if (speechActive) {
        window.speechSynthesis.cancel();
        setSpeechActive(false);
      } else {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.05;
        utterance.onend = () => setSpeechActive(false);
        setSpeechActive(true);
        window.speechSynthesis.speak(utterance);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div className="glass-panel w-full max-w-lg h-full border-l border-cyan-500/30 flex flex-col justify-between p-6 shadow-2xl shadow-cyan-950/50 relative">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <Bot className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="font-syne font-bold text-slate-100 text-base flex items-center gap-2">
                Nivetha's AI Copilot
                <span className="text-[9px] font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-1.5 py-0.2 rounded font-semibold">
                  ONLINE
                </span>
              </div>
              <div className="text-[10px] font-mono text-slate-400">
                POWERED BY GEMINI & RECRUITER ENGINE
              </div>
            </div>
          </div>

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

        {/* Message Feed */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4 font-mono text-xs pr-1">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div className="flex items-center gap-1.5 text-[10px] text-slate-500 mb-1">
                {msg.sender === 'ai' ? (
                  <>
                    <Bot className="w-3 h-3 text-cyan-400" />
                    <span>AI ASSISTANT</span>
                  </>
                ) : (
                  <>
                    <User className="w-3 h-3 text-violet-400" />
                    <span>RECRUITER</span>
                  </>
                )}
                <span>• {msg.timestamp}</span>
              </div>

              <div
                className={`p-4 rounded-2xl max-w-[90%] leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-cyan-500 text-slate-950 font-semibold shadow-lg shadow-cyan-500/20'
                    : 'bg-slate-900/90 border border-slate-800 text-slate-200'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>

                {msg.sender === 'ai' && (
                  <div className="mt-3 pt-2 border-t border-slate-800 flex items-center justify-between">
                    <button
                      onClick={() => handleSpeak(msg.text)}
                      className="text-[10px] text-slate-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
                    >
                      {speechActive ? <VolumeX className="w-3 h-3 text-amber-400" /> : <Volume2 className="w-3 h-3 text-cyan-400" />}
                      <span>{speechActive ? 'Stop Voice' : 'Read Aloud'}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Suggested Questions */}
              {msg.suggestedQuestions && (
                <div className="flex flex-wrap gap-1.5 mt-2 max-w-[90%]">
                  {msg.suggestedQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        if (q.includes('Schedule Meeting')) {
                          onOpenContact();
                          onClose();
                        } else {
                          handleSend(q);
                        }
                      }}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-[10px] text-cyan-300 hover:text-cyan-200 transition-all flex items-center gap-1"
                    >
                      <span>{q}</span>
                      <ArrowRight className="w-2.5 h-2.5" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs">
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>Synthesizing response for recruiter...</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input Box */}
        <div className="pt-4 border-t border-slate-800 space-y-2">
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask about Nivetha's experience, stack, or availability..."
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500 transition-colors"
            />
            <button
              onClick={() => handleSend()}
              className="p-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-all shadow-lg shadow-cyan-500/20"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
