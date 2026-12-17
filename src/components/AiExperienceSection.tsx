import React, { useState } from 'react';
import { Sun, Sparkles, SlidersHorizontal, ArrowUpRight } from 'lucide-react';
import { MIRROR_DEMO_SCENARIOS, STORE_IMAGES } from '../data/conceptData';
import { EditorialImage } from './EditorialImage';

type LightingPreset = 'daylight' | 'vanity' | 'evening';

const LIGHTING_PRESETS: { id: LightingPreset; label: string; tone: string; description: string }[] = [
  {
    id: 'daylight',
    label: 'Natural Daylight',
    tone: '5000K Neutral Crisp',
    description: 'Check true cotton, linen, and office-wear colors as they appear outdoors.',
  },
  {
    id: 'vanity',
    label: 'Warm Vanity',
    tone: '3200K Soft Flattering',
    description: 'Balanced studio warmth designed for calm, unhurried trial room inspection.',
  },
  {
    id: 'evening',
    label: 'Evening Ambient',
    tone: '2700K Golden Glow',
    description: 'Preview festive zari threads and evening silhouettes under celebration lighting.',
  },
];

export const AiExperienceSection: React.FC<{
  selectedScenarioId?: string;
  onSelectScenarioId?: (id: string) => void;
}> = ({ selectedScenarioId, onSelectScenarioId }) => {
  const [internalScenarioId, setInternalScenarioId] = useState<string>(MIRROR_DEMO_SCENARIOS[0].id);
  const [lighting, setLighting] = useState<LightingPreset>('vanity');

  const activeId = selectedScenarioId ?? internalScenarioId;
  const handleSelectScenario = (id: string) => {
    setInternalScenarioId(id);
    onSelectScenarioId?.(id);
  };

  const activeScenario =
    MIRROR_DEMO_SCENARIOS.find((s) => s.id === activeId) ?? MIRROR_DEMO_SCENARIOS[0];
  const activeLighting =
    LIGHTING_PRESETS.find((p) => p.id === lighting) ?? LIGHTING_PRESETS[1];

  return (
    <section id="ai-experience" className="border-b border-[#E3DCCF] bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 md:py-24">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E3DCCF]">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C6D28] mb-3">
              AI Experience · Concept Demonstration
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#111111] leading-[1.1] text-balance">
              Inside the AI Recommendation Room &amp; Smart Trial Suites
            </h2>
          </div>
          <p className="text-sm text-[#57524A] max-w-md leading-relaxed">
            Below is a planned concept demonstration illustrating how our future smart mirror and
            trial suites are designed to work together. Neither the physical store nor the live AI
            mirror is open yet—your feedback helps shape them.
          </p>
        </div>

        {/* Part 1: AI Recommendation Room + Interactive Sample Mirror Demo */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Smart Mirror Concept Photography */}
          <div className="lg:col-span-6 flex flex-col border border-[#E3DCCF] bg-[#FAF8F5]">
            <EditorialImage
              src={STORE_IMAGES.smartMirror}
              alt="Concept visual of a shopper inside the VastraSense AI Recommendation Room standing before a full-length smart mirror"
              aspectClassName="aspect-[4/3]"
              fallbackTitle="AI Recommendation Room Concept"
            />
            <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 text-xs text-[#57524A] mb-3">
                  <span>Planned In-Store Concept</span>
                  <span aria-hidden="true">·</span>
                  <span>Smart Mirror Guidance</span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#111111] mb-3">
                  The AI Recommendation Room
                </h3>
                <p className="text-sm text-[#4A463F] leading-relaxed">
                  Designed as a dedicated consultation bay inside the store. Customers will enter
                  their occasion, budget ceiling, style preference, and fit profile—allowing the
                  smart mirror to shortlist tailored outfits already available on the racks.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E3DCCF] grid grid-cols-2 gap-4 text-xs text-[#57524A]">
                <div>
                  <span className="block text-[#111111] font-medium mb-0.5">Inputs Considered</span>
                  <span>Preferences, measurements, occasion &amp; budget</span>
                </div>
                <div>
                  <span className="block text-[#111111] font-medium mb-0.5">Concept Purpose</span>
                  <span>Faster, stress-free outfit discovery</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Sample Smart Mirror Demonstration */}
          <div className="lg:col-span-6 bg-[#111111] text-white p-6 md:p-8 flex flex-col justify-between border border-[#111111]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/15">
                <div className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#C8AE6E]">
                  <Sparkles className="w-4 h-4" />
                  <span>Interactive Sample Demonstration</span>
                </div>
                <span className="text-xs text-[#D8D2C7]">Planned Capability Preview</span>
              </div>

              {/* Scenario Selector Tabs */}
              <div className="mt-5">
                <p className="text-xs text-[#C7BFB1] mb-3 flex items-center gap-2">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#C8AE6E]" />
                  <span>Select a shopper profile to preview planned mirror output:</span>
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="tablist" aria-label="Smart mirror demonstration profiles">
                  {MIRROR_DEMO_SCENARIOS.map((scenario) => {
                    const isSelected = scenario.id === activeScenario.id;
                    return (
                      <button
                        key={scenario.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => handleSelectScenario(scenario.id)}
                        className={`px-3 py-2.5 text-xs font-medium text-center transition-colors cursor-pointer whitespace-nowrap truncate border ${
                          isSelected
                            ? 'bg-[#C8AE6E] text-[#111111] border-[#C8AE6E]'
                            : 'bg-white/5 text-[#EAE4D7] border-white/15 hover:bg-white/10'
                        }`}
                      >
                        {scenario.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Input Parameters Display */}
              <div className="mt-6 grid grid-cols-2 gap-4 p-4 bg-white/[0.04] border border-white/10 text-xs">
                <div>
                  <span className="block text-[#A9A195]">Occasion</span>
                  <span className="text-[#FAF8F5] font-medium mt-0.5 block">
                    {activeScenario.occasion}
                  </span>
                </div>
                <div>
                  <span className="block text-[#A9A195]">Budget Cap</span>
                  <span className="font-mono tabular-nums text-[#C8AE6E] font-medium mt-0.5 block">
                    {activeScenario.budgetCap}
                  </span>
                </div>
                <div>
                  <span className="block text-[#A9A195]">Fit Profile</span>
                  <span className="text-[#FAF8F5] font-medium mt-0.5 block">
                    {activeScenario.fitProfile}
                  </span>
                </div>
                <div>
                  <span className="block text-[#A9A195]">Style Direction</span>
                  <span className="text-[#FAF8F5] font-medium mt-0.5 block">
                    {activeScenario.stylePreference}
                  </span>
                </div>
              </div>

              {/* Recommended Outfit Preview */}
              <div className="mt-6">
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <h4 className="font-display text-2xl md:text-3xl font-semibold text-white">
                    {activeScenario.recommendedOutfit.title}
                  </h4>
                  <span className="font-mono tabular-nums text-lg font-medium text-[#C8AE6E] whitespace-nowrap shrink-0">
                    {activeScenario.recommendedOutfit.totalEstimate}
                  </span>
                </div>

                <ul className="space-y-2.5 text-sm text-[#EAE4D7] mb-5">
                  {activeScenario.recommendedOutfit.pieces.map((piece) => (
                    <li
                      key={piece}
                      className="flex items-start gap-2.5 pb-2 border-b border-white/10 last:border-b-0 last:pb-0"
                    >
                      <span className="text-[#C8AE6E] font-mono text-xs mt-1">•</span>
                      <span>{piece}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-xs md:text-sm text-[#D8D2C7] leading-relaxed">
                  {activeScenario.recommendedOutfit.rationale}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs text-[#C7BFB1]">
              <span>Palette: {activeScenario.recommendedOutfit.colorStory}</span>
              <span className="text-[#C8AE6E]">{activeScenario.recommendedOutfit.trialRoomNote}</span>
            </div>
          </div>
        </div>

        {/* Part 2: Smart Trial Rooms */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border border-[#E3DCCF] bg-[#FAF8F5]">
          <div className="lg:col-span-6 p-6 md:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C6D28] mb-3">
                Smart Trial Rooms · Fitting Suite Concept
              </p>
              <h3 className="font-display text-3xl md:text-4xl font-semibold text-[#111111] leading-tight mb-4">
                Separate, calm, and thoughtfully lit fitting suites
              </h3>
              <p className="text-sm md:text-base text-[#4A463F] leading-relaxed mb-6">
                Good recommendations only matter if trying them on feels effortless. Instead of
                narrow, harsh-lit cubicles, our planned Smart Trial Rooms give every customer space
                to move, comfortable seating, fabric-friendly hooks, and lighting presets matched
                to where you plan to wear the outfit.
              </p>

              {/* Lighting Preset Preview Selector */}
              <div className="pt-5 border-t border-[#E3DCCF]">
                <div className="flex items-center gap-2 text-xs font-medium text-[#111111] mb-3">
                  <Sun className="w-4 h-4 text-[#8C6D28]" />
                  <span>Preview planned trial room lighting modes:</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {LIGHTING_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setLighting(preset.id)}
                      className={`px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap border ${
                        lighting === preset.id
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-white text-[#111111] border-[#E3DCCF] hover:border-[#111111]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <div className="bg-white border border-[#E3DCCF] p-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-mono text-[#8C6D28]">{activeLighting.tone}</p>
                    <p className="text-sm text-[#4A463F] mt-1">{activeLighting.description}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#E3DCCF] flex items-center justify-between gap-4">
              <span className="text-xs text-[#57524A]">
                Private trial before purchase · Zero obligation
              </span>
              <a
                href="#feedback"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111111] hover:text-[#8C6D28] transition-colors whitespace-nowrap"
              >
                <span>Tell us what matters most</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <EditorialImage
              src={STORE_IMAGES.trialRoom}
              alt="Concept interior of a spacious VastraSense Smart Trial Room with linen drapes, fluted wood paneling, velvet bench, and gold-framed mirror"
              aspectClassName="aspect-[4/3] lg:h-full"
              fallbackTitle="Smart Trial Room Concept"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
