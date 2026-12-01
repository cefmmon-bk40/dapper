import React from 'react';
import { Clock, MapPin, MessageCircle, Navigation, Store } from 'lucide-react';
import type { CopyDictionary } from '../data/translations';

interface BoutiqueMapSectionProps {
  copy: CopyDictionary;
}

export const BoutiqueMapSection: React.FC<BoutiqueMapSectionProps> = ({
  copy,
}) => {
  const mapsDirectionsUrl =
    'https://www.google.com/maps/search/?api=1&query=36.775333,3.058611';
  const whatsappBoutiqueUrl =
    'https://wa.me/213550000000?text=Bonjour%20DAPPER%20Alg%C3%A9rie%2C%20je%20souhaite%20visiter%20la%20boutique%20d%E2%80%99Alger%20ou%20poser%20une%20question.';

  return (
    <section
      id="boutique-alger"
      className="py-14 sm:py-18 bg-[#F8F6F1] border-t border-[#E6E0D6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="mb-8">
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#B08D57] font-semibold">
            {copy.boutique.kicker}
          </p>
          <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#181818]">
            {copy.boutique.title}
          </h2>
        </div>

        <div className="bg-white border border-[#E6E0D6] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* Left Column: Boutique Details */}
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#181818]">
                  {copy.boutique.storeName}
                </h3>
                <p className="mt-2.5 inline-flex items-center gap-2 text-xs font-semibold text-[#3D4A3A] bg-[#3D4A3A]/8 border border-[#3D4A3A]/20 px-3 py-1.5">
                  <Store className="w-3.5 h-3.5 text-[#3D4A3A] shrink-0" />
                  <span>{copy.boutique.clickCollectBadge}</span>
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-[#E6E0D6]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B08D57] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#6E665F] font-semibold">
                      {copy.boutique.addressLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#181818]">
                      {copy.boutique.addressValue}
                    </p>
                    <p className="mt-1 text-xs text-[#6E665F] leading-relaxed">
                      {copy.boutique.addressDirections}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#B08D57] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#6E665F] font-semibold">
                      {copy.boutique.hoursLabel}
                    </p>
                    <p className="mt-0.5 text-sm text-[#181818] tabular-nums">
                      {copy.boutique.hoursValue}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E6E0D6] flex flex-wrap gap-3">
              <a
                href={mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#181818] text-[#F8F6F1] hover:bg-[#2C2824] transition-colors text-xs font-semibold tracking-wide whitespace-nowrap"
              >
                <Navigation className="w-3.5 h-3.5 text-[#D8B882] shrink-0" />
                <span>{copy.boutique.directionsBtn}</span>
              </a>

              <a
                href={whatsappBoutiqueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#181818]/30 bg-[#F8F6F1] text-[#181818] hover:border-[#181818] transition-colors text-xs font-medium tracking-wide whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#3D4A3A] shrink-0" />
                <span>{copy.boutique.whatsappBtn}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Google Maps Iframe */}
          <div className="lg:col-span-6 p-4 sm:p-6 bg-[#F8F6F1]/50 border-t lg:border-t-0 lg:border-s border-[#E6E0D6]">
            <div className="w-full h-[300px] sm:h-[340px] lg:h-full min-h-[320px] rounded-lg overflow-hidden border border-[#E6E0D6] bg-[#EAE3D2]">
              <iframe
                title="DAPPER Flagship Store — Alger Centre, Alger"
                src="https://maps.google.com/maps?q=36.775333,3.058611&z=17&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
