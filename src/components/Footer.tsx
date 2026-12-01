import React from 'react';
import type { CopyDictionary } from '../data/translations';

interface FooterProps {
  copy: CopyDictionary;
}

export const Footer: React.FC<FooterProps> = ({ copy }) => {
  return (
    <footer className="bg-[#181818] text-[#EAE3D2] border-t border-[#2A2621]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-12 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div>
            <p className="font-editorial text-2xl tracking-[0.28em] font-semibold text-[#F8F6F1]">
              DAPPER
            </p>
            <p className="mt-2 text-xs text-[#D8B882]">
              {copy.footer.boutiqueTitle}
            </p>
          </div>

          <div className="text-xs text-[#EAE3D2]/80 leading-relaxed">
            <p className="font-semibold text-[#F8F6F1] uppercase tracking-[0.14em] mb-1.5">
              Atelier
            </p>
            <p>{copy.footer.boutiqueAddress}</p>
            <p className="mt-1.5 text-[11px] text-[#EAE3D2]/60">
              {copy.boutique.addressDirections}
            </p>
          </div>

          <div className="text-xs text-[#EAE3D2]/80 leading-relaxed">
            <p className="font-semibold text-[#F8F6F1] uppercase tracking-[0.14em] mb-1.5">
              {copy.footer.serviceTitle}
            </p>
            <p>{copy.footer.serviceHours}</p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#2A2621] flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-[#EAE3D2]/60">
          <p>{copy.footer.copyright}</p>
          <span aria-hidden="true" className="text-[#EAE3D2]/30">
            •
          </span>
          <p className="tracking-[0.16em] uppercase text-[#B08D57]">
            Alger · 58 Wilayas
          </p>
        </div>
      </div>
    </footer>
  );
};
