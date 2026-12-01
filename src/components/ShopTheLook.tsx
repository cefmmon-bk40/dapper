import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import {
  DAPPER_PRODUCTS,
  FALLBACK_PRODUCT_IMAGE,
  LOOKBOOK_FLATLAY_IMAGE,
  SHOP_THE_LOOK_IDS,
  type DapperProduct,
} from '../data/products';
import type { CopyDictionary, Language } from '../data/translations';
import { calculateLookBundlePricing, formatDZD } from '../utils/pricing';

interface ShopTheLookProps {
  lang: Language;
  copy: CopyDictionary;
  onInspectProduct: (product: DapperProduct) => void;
  onOrderCompleteLook: (products: DapperProduct[]) => void;
}

export const ShopTheLook: React.FC<ShopTheLookProps> = ({
  lang,
  copy,
  onInspectProduct,
  onOrderCompleteLook,
}) => {
  const [lookImgSrc, setLookImgSrc] = useState(LOOKBOOK_FLATLAY_IMAGE);

  const lookProducts = SHOP_THE_LOOK_IDS.map((id) =>
    DAPPER_PRODUCTS.find((p) => p.id === id)
  ).filter((p): p is DapperProduct => Boolean(p));

  const rawTotal = lookProducts.reduce((sum, p) => sum + p.priceDzd, 0);
  const { originalTotal, discountedTotal, savings } =
    calculateLookBundlePricing(rawTotal);

  return (
    <section id="lookbook" className="py-14 sm:py-20 bg-[#F8F6F1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Distinct Flat-Lay Editorial Lookbook Image */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[360px] aspect-[3/4] lg:aspect-auto border border-[#E6E0D6] bg-[#EAE3D2] overflow-hidden">
              <img
                src={lookImgSrc}
                alt={copy.look.title}
                referrerPolicy="no-referrer"
                onError={() => {
                  if (lookImgSrc !== FALLBACK_PRODUCT_IMAGE) {
                    setLookImgSrc(FALLBACK_PRODUCT_IMAGE);
                  }
                }}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Curated Outfit Breakdown & -15% Bundle Incentive */}
          <div className="lg:col-span-7 bg-white border border-[#E6E0D6] p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 text-xs tracking-[0.16em] uppercase text-[#B08D57] font-semibold">
                <span>{copy.look.kicker}</span>
                <span className="text-[#6E665F]">{copy.look.piecesLabel}</span>
              </div>

              <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-medium text-[#181818] text-balance">
                {copy.look.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#6E665F] leading-relaxed max-w-xl">
                {copy.look.subtitle}
              </p>

              {/* Piece List */}
              <div className="mt-6 divide-y divide-[#E6E0D6] border-y border-[#E6E0D6]">
                {lookProducts.map((item) => {
                  const itemName = lang === 'ar' ? item.nameAr : item.nameFr;
                  const defaultColor =
                    lang === 'ar' ? item.colors[0].nameAr : item.colors[0].nameFr;
                  return (
                    <div
                      key={item.id}
                      className="py-3.5 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <img
                          src={item.imageUrl}
                          alt={itemName}
                          referrerPolicy="no-referrer"
                          className="w-14 h-16 object-cover border border-[#E6E0D6] shrink-0 bg-[#EFEAE0]"
                        />
                        <div className="min-w-0">
                          <h3 className="font-editorial text-lg font-semibold text-[#181818] truncate">
                            {itemName}
                          </h3>
                          <p className="text-xs text-[#6E665F] mt-0.5 tabular-nums">
                            {defaultColor} · {formatDZD(item.priceDzd, lang)}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onInspectProduct(item)}
                        className="px-3.5 py-2 text-xs font-medium border border-[#E6E0D6] text-[#181818] hover:border-[#181818] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {copy.look.inspectPiece}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bundle Incentive Block (-15% + Livraison Gratuite) */}
            <div className="mt-6 bg-[#F8F6F1] border border-[#B08D57]/55 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#181818]">
                  <Sparkles className="w-3.5 h-3.5 text-[#B08D57]" />
                  <span>{copy.look.bundleOfferTitle}</span>
                </p>
                <span className="px-2.5 py-1 text-[11px] font-semibold bg-[#5B1E26] text-[#F8F6F1] tracking-wide whitespace-nowrap">
                  {copy.look.savingsBadge}
                </span>
              </div>

              <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span
                      data-testid="look-bundle-price"
                      className="text-2xl sm:text-[26px] font-semibold text-[#181818] tabular-nums whitespace-nowrap shrink-0"
                    >
                      {formatDZD(discountedTotal, lang)}
                    </span>
                    <span
                      data-testid="look-original-price"
                      className="text-sm text-[#6E665F] line-through tabular-nums whitespace-nowrap shrink-0"
                    >
                      {formatDZD(originalTotal, lang)}
                    </span>
                  </div>
                  <p className="text-xs text-[#3D4A3A] font-medium mt-1">
                    {copy.look.freeShippingNote} ({formatDZD(savings, lang)} économisés)
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOrderCompleteLook(lookProducts)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#181818] text-[#F8F6F1] hover:bg-[#2C2824] transition-colors text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{copy.look.orderLookCta}</span>
                  <ArrowRight
                    className={`w-4 h-4 text-[#D8B882] ${
                      lang === 'ar' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
