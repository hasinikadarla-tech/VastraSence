import React from 'react';
import { CUSTOMER_JOURNEY } from '../data/conceptData';

export const AboutAndJourneySection: React.FC = () => {
  return (
    <>
      {/* About Us Section */}
      <section id="about" className="border-b border-[#E3DCCF] bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C6D28] mb-4">
                About Us · Startup Vision
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#111111] leading-[1.1] text-balance">
                Making personal styling intuitive and affordable for Indian shoppers
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <p className="text-base md:text-lg text-[#3D3A34] leading-relaxed">
                VastraSense is an early-stage fashion retail startup built around a straightforward
                belief: everyday shoppers deserve thoughtful outfit guidance without luxury boutique
                prices. We are designing a physical store concept where artificial intelligence
                assists your eye, while real fabrics and private trial rooms let you verify every
                fit before you buy.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#E3DCCF]">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#111111] mb-2">
                    The Problem
                  </h3>
                  <p className="text-sm text-[#57524A] leading-relaxed">
                    Traditional stores overwhelm shoppers with crowded racks and unhelpful trial
                    rooms, while online shopping leaves fit, drape, and fabric quality to guesswork.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#111111] mb-2">
                    Our Mission
                  </h3>
                  <p className="text-sm text-[#57524A] leading-relaxed">
                    Combine budget-friendly Indian &amp; Western apparel with an in-store AI
                    Recommendation Room that simplifies selection around your frame and budget.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#111111] mb-2">
                    Our Vision
                  </h3>
                  <p className="text-sm text-[#57524A] leading-relaxed">
                    Redefine neighborhood clothing retail across India—where technology feels calm,
                    personal, and grounded in comfortable physical spaces.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="border-b border-[#E3DCCF] bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-[#E3DCCF]">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C6D28] mb-3">
                How It Works · Planned Store Journey
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#111111] leading-[1.1] text-balance">
                Five calm steps from discovery to your ideal outfit
              </h2>
            </div>
            <p className="text-sm text-[#57524A] max-w-md leading-relaxed">
              Every stage of the planned store layout is sequenced to remove clutter and help you
              discover clothes that genuinely fit your life and budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {CUSTOMER_JOURNEY.map((step) => (
              <article
                key={step.stepNumber}
                className="bg-white border border-[#E3DCCF] p-6 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-baseline justify-between mb-5 pb-3 border-b border-[#E3DCCF]">
                    <span className="font-mono tabular-nums text-sm font-medium text-[#8C6D28]">
                      {step.stepNumber}.
                    </span>
                    <span className="text-xs text-[#57524A]">Planned Step</span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#111111] leading-snug mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs font-medium text-[#8C6D28] mb-3">{step.subtitle}</p>
                  <p className="text-sm text-[#57524A] leading-relaxed">{step.description}</p>
                </div>

                <p className="mt-6 pt-4 border-t border-[#E3DCCF]/70 text-xs text-[#4A463F]">
                  {step.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
