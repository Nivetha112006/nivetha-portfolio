import React, { useState } from 'react';
import { AuroraBackground } from './components/3d/AuroraBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EducationSection } from './components/EducationSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ResearchPublications } from './components/ResearchPublications';
import { CertificationsAndAwards } from './components/CertificationsAndAwards';
import { ResumeSection } from './components/ResumeSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AICopilotDrawer } from './components/AICopilotDrawer';
import { InteractiveResumeModal } from './components/InteractiveResumeModal';

export default function App() {
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen text-slate-100 relative bg-slate-950 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      
      {/* Aurora Ambient Canvas Background & Star Particles */}
      <AuroraBackground />

      {/* Floating Top Navigation */}
      <Navbar
        onOpenCopilot={() => setCopilotOpen(true)}
        onOpenResume={() => setResumeModalOpen(true)}
        onOpenContact={scrollToContact}
      />

      {/* Main Page Layout */}
      <main className="relative z-10">
        {/* 1. Hero Section with 3D Globe */}
        <HeroSection
          onOpenCopilot={() => setCopilotOpen(true)}
          onOpenResume={() => setResumeModalOpen(true)}
          onOpenContact={scrollToContact}
        />

        {/* 2. Educational Background */}
        <EducationSection />

        {/* 3. Featured Projects & Interactive Simulators */}
        <ProjectsSection />

        {/* 3. Skills Matrix & Competency Radar */}
        <SkillsSection />

        {/* 4. Career History & Quantitative Impact */}
        <ExperienceSection />

        {/* 5. Academic Research & Publications */}
        <ResearchPublications />

        {/* 6. Certifications & Hackathon Wins */}
        <CertificationsAndAwards />

        {/* 8. Full On-Page Resume */}
        <ResumeSection
          onOpenResumeModal={() => setResumeModalOpen(true)}
          onOpenContact={scrollToContact}
        />

        {/* 9. Contact & Recruiter Inquiry */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* AI Recruiter Copilot Assistant Drawer */}
      <AICopilotDrawer
        isOpen={copilotOpen}
        onClose={() => setCopilotOpen(false)}
        onOpenContact={scrollToContact}
      />

      {/* Tailorable Resume Modal (PDF / Raw JSON) */}
      <InteractiveResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />

    </div>
  );
}
