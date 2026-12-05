/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSecuritySection } from './components/AboutSecuritySection';
import { AiAgentsCatalogSection } from './components/AiAgentsCatalogSection';
import { AiLabsSection } from './components/AiLabsSection';
import { AiSquadShowcaseSection } from './components/AiSquadShowcaseSection';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import {
  ContactSection,
  type ContactPrefillState,
  type ServiceInquiryPreset,
} from './components/ContactSection';
import { CreativeChannelsSection } from './components/CreativeChannelsSection';
import { Footer } from './components/Footer';
import { FullStackPackagesSection } from './components/FullStackPackagesSection';
import { HeroSection } from './components/HeroSection';
import { IndustriesServedSection } from './components/IndustriesServedSection';
import { LiveProductionSection } from './components/LiveProductionSection';
import { Navbar } from './components/Navbar';
import { ProjectEstimator } from './components/ProjectEstimator';
import { ProjectModal } from './components/ProjectModal';
import { SkillsSection } from './components/SkillsSection';
import { Tarak3DStudioSection } from './components/Tarak3DStudioSection';
import { TemplatesShowcaseSection } from './components/templates/TemplatesShowcaseSection';
import { VoiceAutomationSystemsSection } from './components/VoiceAutomationSystemsSection';
import { CurrencyProvider } from './context/CurrencyContext';
import { FlagshipProject } from './data/portfolioData';

interface DemoModalState {
  project: FlagshipProject;
  chapterIndex: number;
  autoPlay: boolean;
}

export default function App() {
  const [demoModal, setDemoModal] = useState<DemoModalState | null>(null);
  const [caseStudyProject, setCaseStudyProject] =
    useState<FlagshipProject | null>(null);
  const [prefilledInquiry, setPrefilledInquiry] =
    useState<ContactPrefillState | null>(null);

  const handleOpenProjectDemo = (
    project: FlagshipProject,
    chapterIndex = 0,
    autoPlay = false,
  ) => {
    setCaseStudyProject(null);
    setDemoModal({ project, chapterIndex, autoPlay });
  };

  const handleOpenCaseStudy = (project: FlagshipProject) => {
    setDemoModal(null);
    setCaseStudyProject(project);
  };

  const handleSelectInquiry = (preset: ServiceInquiryPreset) => {
    setPrefilledInquiry({
      ...preset,
      nonce: Date.now(),
    });
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <CurrencyProvider>
      <div className="relative min-h-screen overflow-x-hidden bg-[#05070B] text-slate-100">
        {/* Subtle Architectural Dot-Matrix + Hairline Grid Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="bg-engineering-grid absolute inset-0 opacity-45" />
          <div className="dark-stark-grain absolute inset-0" />
          {/* Restrained studio horizon sheen */}
          <div className="absolute -top-48 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.08)_0%,rgba(59,130,246,0.03)_48%,transparent_74%)] blur-3xl" />
        </div>

        {/* Main Single-Page Portfolio Shell */}
        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />

          <main className="flex-1">
            <HeroSection />
            <AiSquadShowcaseSection onSelectInquiry={handleSelectInquiry} />
            <Tarak3DStudioSection />
            <AiLabsSection
              onOpenProjectDemo={handleOpenProjectDemo}
              onOpenCaseStudy={handleOpenCaseStudy}
              onSelectInquiry={handleSelectInquiry}
            />
            <LiveProductionSection
              onOpenProjectDemo={handleOpenProjectDemo}
              onOpenCaseStudy={handleOpenCaseStudy}
            />
            <TemplatesShowcaseSection />
            <VoiceAutomationSystemsSection
              onSelectInquiry={handleSelectInquiry}
            />
            <SkillsSection />
            <AboutSecuritySection />
            <FullStackPackagesSection onSelectInquiry={handleSelectInquiry} />
            <ProjectEstimator />
            <AiAgentsCatalogSection onSelectInquiry={handleSelectInquiry} />
            <IndustriesServedSection />
            <CreativeChannelsSection />
            <ContactSection prefilledInquiry={prefilledInquiry} />
          </main>

          <Footer />
        </div>

        {/* Unified Interactive "Inspect & Watch Demo" 9:16 Phone Modal */}
        <ProjectModal
          project={demoModal?.project ?? null}
          initialChapterIndex={demoModal?.chapterIndex ?? 0}
          autoPlayOnOpen={demoModal?.autoPlay ?? false}
          onClose={() => setDemoModal(null)}
        />

        {/* Interactive Slide-Over Architecture & Case Study Drawer */}
        <CaseStudyDrawer
          project={caseStudyProject}
          onClose={() => setCaseStudyProject(null)}
          onWatchDemo={(project) => handleOpenProjectDemo(project, 0, true)}
        />
      </div>
    </CurrencyProvider>
  );
}
