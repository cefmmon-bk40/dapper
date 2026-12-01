import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { CopyDictionary, Language } from '../data/translations';
import { HERO_EDITORIAL_IMAGE } from '../data/products';

interface HeroProps {
  copy: CopyDictionary;
  lang: Language;
  onExploreCatalog: () => void;
  onExploreLook: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  copy,
  lang,
  onExploreCatalog,
  onExploreLook,
}) => {
  return (
    <section
      id="top"
      className="border-b border-[#E6E0D6] bg-[#F8F6F1]"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-stretch lg:min-h-[calc(100vh-140px)] lg:max-h-[720px]">
          {/* Left 50%: Editorial Copy, CTAs & Trust Line */}
          <div className="flex flex-col justify-between py-2 lg:py-6 order-2 lg:order-1">
            <div>
              <p className="text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#B08D57] font-semibold mb-3">
                {copy.hero.kicker}
              </p>
              <h1
                className="font-editorial text-[#181818] font-medium leading-[1.06] tracking-[-0.01em] text-balance"
                style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.65rem)' }}
              >
                {copy.hero.headline}
              </h1>
              <p className="mt-4 sm:mt-5 text-[#6E665F] text-sm sm:text-base lg:text-[17px] leading-relaxed max-w-xl">
                {copy.hero.subtitle}
              </p>
            </div>

            <div className="mt-6 lg:mt-8 pt-5 border-t border-[#E6E0D6] space-y-4">
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={onExploreCatalog}
                  className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 bg-[#181818] text-[#F8F6F1] hover:bg-[#2C2824] transition-colors text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{copy.hero.primaryCta}</span>
                  <ArrowRight
                    className={`w-4 h-4 text-[#D8B882] ${
                      lang === 'ar' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <button
                  type="button"
                  onClick={onExploreLook}
                  className="inline-flex items-center px-5 sm:px-6 py-3.5 border border-[#181818]/30 text-[#181818] hover:border-[#181818] bg-white transition-colors text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copy.hero.secondaryCta}
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#4A3525] font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#B08D57] shrink-0" />
                <span>{copy.hero.trustLine}</span>
              </div>
            </div>
          </div>

          {/* Right 50%: Full-Height Editorial Portrait */}
          <div className="order-1 lg:order-2 h-[340px] sm:h-[440px] lg:h-full">
            <div className="relative w-full h-full overflow-hidden border border-[#E6E0D6] bg-[#EAE3D2]">
              <img
                src={HERO_EDITORIAL_IMAGE}
                alt={copy.hero.editorialCaption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#181818]/75 via-[#181818]/25 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 inset-x-4 sm:inset-x-5 flex items-center justify-between gap-3 text-[#F8F6F1]">
                <span className="text-[11px] sm:text-xs tracking-[0.12em] uppercase truncate">
                  {copy.hero.editorialCaption}
                </span>
                <span className="text-[11px] sm:text-xs text-[#D8B882] tabular-nums whitespace-nowrap shrink-0">
                  58 Wilayas · COD
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
