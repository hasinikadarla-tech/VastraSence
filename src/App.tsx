import React, { useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndJourneySection } from './components/AboutAndJourneySection';
import { AiExperienceSection } from './components/AiExperienceSection';
import { CollectionsAndWhySection } from './components/CollectionsAndWhySection';
import { FeedbackAndContactSection } from './components/FeedbackAndContactSection';
import { Footer } from './components/Footer';
import { FounderInsightsModal } from './components/FounderInsightsModal';
import { MIRROR_DEMO_SCENARIOS } from './data/conceptData';

export default function App() {
  const [mirrorScenarioId, setMirrorScenarioId] = useState<string>(MIRROR_DEMO_SCENARIOS[0].id);
  const [founderModalOpen, setFounderModalOpen] = useState(false);

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#111111]">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <AboutAndJourneySection />
          <AiExperienceSection
            selectedScenarioId={mirrorScenarioId}
            onSelectScenarioId={setMirrorScenarioId}
          />
          <CollectionsAndWhySection onPreviewInMirror={setMirrorScenarioId} />
          <FeedbackAndContactSection />
        </main>
        <Footer onOpenFounderPortal={() => setFounderModalOpen(true)} />
        <FounderInsightsModal
          isOpen={founderModalOpen}
          onClose={() => setFounderModalOpen(false)}
        />
      </div>
    </ErrorBoundary>
  );
}
