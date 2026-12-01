import React from 'react';
import { Banknote, RefreshCw, ShieldCheck, Truck } from 'lucide-react';
import type { CopyDictionary } from '../data/translations';

interface TrustStripProps {
  copy: CopyDictionary;
}

export const TrustStrip: React.FC<TrustStripProps> = ({ copy }) => {
  const pillars = [
    {
      icon: Banknote,
      title: copy.trust.codTitle,
      desc: copy.trust.codDesc,
    },
    {
      icon: RefreshCw,
      title: copy.trust.exchangeTitle,
      desc: copy.trust.exchangeDesc,
    },
    {
      icon: ShieldCheck,
      title: copy.trust.qualityTitle,
      desc: copy.trust.qualityDesc,
    },
    {
      icon: Truck,
      title: copy.trust.shippingTitle,
      desc: copy.trust.shippingDesc,
    },
  ];

  return (
    <section className="bg-white border-y border-[#E6E0D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-4">
                <div className="w-10 h-10 shrink-0 border border-[#E6E0D6] bg-[#F8F6F1] flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#B08D57]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#181818]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#6E665F]">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
