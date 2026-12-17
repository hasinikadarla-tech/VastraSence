import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CLOTHING_CATEGORIES, WHY_CHOOSE_US, type ClothingCategory } from '../data/conceptData';
import { EditorialImage } from './EditorialImage';

type FilterGroup = 'All' | 'Womens' | 'Mens' | 'Occasion';

const FILTER_TABS: { id: FilterGroup; label: string }[] = [
  { id: 'All', label: 'All Categories (8)' },
  { id: 'Womens', label: "Women's & Daily" },
  { id: 'Mens', label: "Men's & Casual" },
  { id: 'Occasion', label: 'Ethnic, Party & Seasonal' },
];

const CATEGORY_TO_MIRROR_MAP: Record<string, string> = {
  'womens-fashion': 'work-smart',
  'mens-fashion': 'weekend-mens',
  'ethnic-wear': 'festive-budget',
  'western-wear': 'work-smart',
  'casual-wear': 'weekend-mens',
  'daily-wear': 'work-smart',
  'party-wear': 'party-night',
  'seasonal-collections': 'festive-budget',
};

const GarmentSilhouetteGraphic: React.FC<{ categoryId: string }> = ({ categoryId }) => {
  // Architectural minimalist fashion sketch SVG for textile-card slots
  return (
    <div className="aspect-[3/4] w-full bg-[#F2EDE4] border-b border-[#E3DCCF] relative flex flex-col justify-between p-6 overflow-hidden">
      <div className="flex items-center justify-between text-xs text-[#57524A]">
        <span>Atelier Pattern Spec</span>
        <span className="font-mono uppercase">{categoryId.split('-')[0]}</span>
      </div>

      <div className="flex-1 flex items-center justify-center py-4">
        <svg
          viewBox="0 0 180 220"
          className="w-36 h-44 text-[#111111]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          aria-hidden="true"
        >
          {/* Minimalist editorial garment silhouette */}
          <path d="M62 28 L90 42 L118 28" stroke="#8C6D28" />
          <path d="M62 28 L34 52 L44 94 L58 88 L54 192 L126 192 L122 88 L136 94 L146 52 L118 28" />
          <line x1="90" y1="42" x2="90" y2="192" stroke="#8C6D28" strokeDasharray="3 3" />
          <line x1="56" y1="106" x2="124" y2="106" stroke="#111111" strokeOpacity="0.35" />
          <circle cx="90" cy="70" r="2" fill="#8C6D28" stroke="none" />
          <circle cx="90" cy="88" r="2" fill="#8C6D28" stroke="none" />
        </svg>
      </div>

      <div className="text-xs text-[#57524A] flex items-center justify-between border-t border-[#E3DCCF] pt-3">
        <span>In-Store Fabric Swatch Card</span>
        <span className="text-[#8C6D28]">Smart Mirror Indexed</span>
      </div>
    </div>
  );
};

export const CollectionsAndWhySection: React.FC<{
  onPreviewInMirror: (scenarioId: string) => void;
}> = ({ onPreviewInMirror }) => {
  const [activeFilter, setActiveFilter] = useState<FilterGroup>('All');

  const visibleCategories =
    activeFilter === 'All'
      ? CLOTHING_CATEGORIES
      : CLOTHING_CATEGORIES.filter((cat) => cat.group === activeFilter);

  const handlePreviewClick = (category: ClothingCategory) => {
    const scenarioId = CATEGORY_TO_MIRROR_MAP[category.id] ?? 'festive-budget';
    onPreviewInMirror(scenarioId);
    const target = document.getElementById('ai-experience');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Collections Section */}
      <section id="collections" className="border-b border-[#E3DCCF] bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 md:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E3DCCF]">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C6D28] mb-3">
                Collections · Planned Assortment
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#111111] leading-[1.1] text-balance">
                Trendy, wearable clothing across eight core categories
              </h2>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              className="flex flex-wrap items-center gap-1.5 bg-[#F2EDE4] p-1 border border-[#E3DCCF]"
              role="tablist"
              aria-label="Filter clothing categories"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#111111] text-white'
                        : 'text-[#57524A] hover:text-[#111111]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleCategories.map((category) => (
              <article
                key={category.id}
                className="bg-white border border-[#E3DCCF] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  {category.image ? (
                    <EditorialImage
                      src={category.image}
                      alt={category.imageAlt ?? category.name}
                      aspectClassName="aspect-[3/4]"
                      fallbackTitle={category.name}
                    />
                  ) : (
                    <GarmentSilhouetteGraphic categoryId={category.id} />
                  )}

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#57524A] mb-2">
                      <span>{category.fabricNote.split('&')[0].trim()}</span>
                      <span className="font-mono tabular-nums text-[#8C6D28] font-medium whitespace-nowrap">
                        {category.priceBand}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-[#111111] mb-2">
                      {category.name}
                    </h3>
                    <p className="text-sm text-[#57524A] leading-relaxed mb-4">
                      {category.description}
                    </p>

                    <div className="pt-3 border-t border-[#E3DCCF]/80">
                      <p className="text-xs text-[#111111] font-medium mb-2">Planned Silhouettes</p>
                      <p className="text-xs text-[#57524A] leading-relaxed">
                        {category.featuredLooks.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#E3DCCF]/70 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5" aria-label="Planned color swatches">
                    {category.swatches.map((swatch) => (
                      <span
                        key={swatch.name}
                        title={swatch.name}
                        className="w-4 h-4 rounded-full border border-[#111111]/20 inline-block"
                        style={{ backgroundColor: swatch.hex }}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePreviewClick(category)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#111111] hover:text-[#8C6D28] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Preview in Mirror</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-choose-us" className="border-b border-[#2A2824] bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/15">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C8AE6E] mb-3">
                Why Choose Us · Core Value Proposition
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-semibold text-white leading-[1.1] text-balance">
                Built around budget clarity, personal fit, and real comfort
              </h2>
            </div>
            <p className="text-sm text-[#D8D2C7] max-w-md leading-relaxed">
              Designed for Indian shoppers who want confident outfit choices without paying luxury
              styling fees or settling for impersonal online guessing.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-6 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => {
              const spanClass = idx < 2 ? 'md:col-span-3' : 'md:col-span-2';
              return (
                <article
                  key={item.index}
                  className={`${spanClass} bg-white/[0.04] border border-white/15 p-7 flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5 pb-3 border-b border-white/10">
                      <span className="font-mono tabular-nums text-sm text-[#C8AE6E]">
                        {item.index}.
                      </span>
                      <span className="text-xs text-[#C7BFB1]">{item.contrastPoint}</span>
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl font-semibold text-white mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#D8D2C7] leading-relaxed">{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
