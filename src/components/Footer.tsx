import React from 'react';

interface FooterProps {
  onOpenFounderPortal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenFounderPortal }) => {
  return (
    <footer className="bg-[#111111] text-[#EAE4D7]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          <div className="md:col-span-5">
            <a href="#home" className="font-display text-3xl font-semibold text-white">
              VastraSense
            </a>
            <p className="text-sm text-[#C7BFB1] leading-relaxed mt-3 max-w-sm">
              An AI-powered, budget-friendly clothing retail startup concept in India—combining
              smart mirror outfit suggestions with comfortable private trial rooms.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-medium uppercase tracking-wider text-[#C8AE6E] mb-4">
              Explore Concept
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#D8D2C7]">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#ai-experience" className="hover:text-white transition-colors">
                  AI Experience
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-white transition-colors">
                  Collections
                </a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-white transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#feedback" className="hover:text-white transition-colors">
                  Feedback
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-medium uppercase tracking-wider text-[#C8AE6E] mb-3">
                Concept Disclosure
              </h3>
              <p className="text-xs text-[#C7BFB1] leading-relaxed">
                Pre-launch startup validation site. Our physical flagship store and smart mirror
                hardware are planned concepts under active development.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A9A195]">
          <p>© {new Date().getFullYear()} VastraSense Retail Concept. All rights reserved.</p>
          <button
            type="button"
            onClick={onOpenFounderPortal}
            className="text-[#C8AE6E] hover:text-white transition-colors cursor-pointer underline underline-offset-4"
          >
            Founder Insights
          </button>
        </div>
      </div>
    </footer>
  );
};
