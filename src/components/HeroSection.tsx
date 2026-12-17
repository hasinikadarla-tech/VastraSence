import React from 'react';
import { ArrowRight } from 'lucide-react';
import { STORE_IMAGES } from '../data/conceptData';
import { EditorialImage } from './EditorialImage';

const CONCEPT_STRIP = [
  {
    label: 'Concept Status',
    value: 'Pre-Launch Validation',
    note: 'First store planned in India',
  },
  {
    label: 'Core Room',
    value: 'AI Recommendation Room',
    note: 'Planned smart mirror styling',
  },
  {
    label: 'Fitting Suites',
    value: 'Smart Trial Rooms',
    note: 'Private, unhurried comfort',
  },
  {
    label: 'Target Range',
    value: '₹499 – ₹2,999',
    note: 'Accessible everyday pricing',
  },
];

export const HeroSection: React.FC = () => {
  return (
    <section id="home" className="border-b border-[#E3DCCF] bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-10 pb-12 md:pt-16 md:pb-16">
        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C6D28] mb-5">
                Concept Preview · Planned Indian Retail Store
              </p>

              <h1 className="font-display text-[clamp(2.5rem,4.4vw,4.15rem)] font-semibold leading-[1.06] tracking-tight text-[#111111] text-balance mb-6">
                Fashion Meets Intelligence
              </h1>

              <p className="text-base md:text-lg text-[#4A463F] leading-relaxed max-w-xl mb-8">
                Discover affordable fashion powered by artificial intelligence. Your style, your
                budget, your experience.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#ai-experience"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#111111] text-white text-sm font-medium tracking-wide hover:bg-[#8C6D28] transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  <span>Explore AI Concept</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#feedback"
                  className="inline-flex items-center px-5 py-3.5 text-sm font-medium text-[#111111] border border-[#111111]/25 hover:border-[#111111] hover:bg-[#F2EDE4] transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  Share Your Feedback
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#E3DCCF] text-xs text-[#57524A] flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span>AI Recommendation Room</span>
              <span aria-hidden="true">·</span>
              <span>Smart Trial Suites</span>
              <span aria-hidden="true">·</span>
              <span>Women’s, Men’s, Ethnic &amp; Western</span>
            </div>
          </div>

          <div className="lg:col-span-7 flex">
            <div className="w-full relative border border-[#E3DCCF] bg-[#F2EDE4] overflow-hidden">
              <EditorialImage
                src={STORE_IMAGES.hero}
                alt="Architectural concept view of the planned VastraSense clothing store featuring travertine walls, matte black racks, brushed gold accents, and a smart mirror"
                aspectClassName="aspect-[16/10] lg:h-full"
                fallbackTitle="VastraSense Flagship Concept"
              />
              <div className="bg-gradient-to-t from-black/80 via-black/35 to-transparent absolute inset-x-0 bottom-0 p-5 md:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="text-xs tracking-wider uppercase text-[#E6DEC8]">
                    Architectural Store Vision
                  </p>
                  <p className="text-sm md:text-base text-white font-medium mt-1">
                    Curated affordable racks paired with private AI mirror guidance
                  </p>
                </div>
                <span className="text-xs text-[#E6DEC8] whitespace-nowrap shrink-0">
                  Planned Retail Format
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Concept Strip below Hero Split */}
        <div className="mt-10 pt-8 border-t border-[#E3DCCF] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CONCEPT_STRIP.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="text-xs text-[#57524A]">{item.label}</span>
              <span className="font-display text-2xl font-semibold text-[#111111] mt-1">
                {item.value}
              </span>
              <span className="text-xs text-[#8C6D28] mt-1">{item.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
