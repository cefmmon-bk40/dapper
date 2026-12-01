import React, { useState } from 'react';
import { Ruler, X } from 'lucide-react';
import type { SizeSystem } from '../data/products';
import type { CopyDictionary } from '../data/translations';
import { recommendSize } from '../utils/pricing';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  sizeSystem: SizeSystem;
  copy: CopyDictionary;
  onApplySize: (size: string) => void;
}

const APPAREL_CHART = [
  { size: 'S', chest: '92 – 96', height: '165 – 173', weight: '55 – 66' },
  { size: 'M', chest: '97 – 102', height: '172 – 180', weight: '67 – 77' },
  { size: 'L', chest: '103 – 108', height: '176 – 185', weight: '78 – 87' },
  { size: 'XL', chest: '109 – 115', height: '180 – 190', weight: '88 – 98' },
  { size: 'XXL', chest: '116 – 122', height: '184 – 196', weight: '99 – 115' },
];

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({
  isOpen,
  onClose,
  sizeSystem,
  copy,
  onApplySize,
}) => {
  const [heightCm, setHeightCm] = useState(178);
  const [weightKg, setWeightKg] = useState(76);

  if (!isOpen) return null;

  const suggested = recommendSize(heightCm, weightKg, sizeSystem);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-title"
    >
      <div
        className="fixed inset-0 bg-[#181818]/55 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-lg bg-[#F8F6F1] border border-[#E6E0D6] shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E6E0D6]">
          <div className="flex items-center gap-3">
            <Ruler className="w-5 h-5 text-[#B08D57] shrink-0" />
            <div>
              <h2
                id="size-guide-title"
                className="font-editorial text-2xl font-semibold text-[#181818]"
              >
                {copy.sizeGuide.title}
              </h2>
              <p className="text-xs text-[#6E665F] mt-0.5">
                {copy.sizeGuide.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.sizeGuide.close}
            className="p-2 text-[#6E665F] hover:text-[#181818] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Interactive Height & Weight Calculator */}
        <div className="mt-5 bg-white border border-[#E6E0D6] p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="guide-height"
                className="flex items-center justify-between text-xs font-medium text-[#181818]"
              >
                <span>{copy.sizeGuide.heightLabel}</span>
                <span className="tabular-nums font-semibold text-[#B08D57]">
                  {heightCm} cm
                </span>
              </label>
              <input
                id="guide-height"
                type="range"
                min={155}
                max={200}
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="mt-2 w-full accent-[#181818] cursor-pointer"
              />
            </div>

            <div>
              <label
                htmlFor="guide-weight"
                className="flex items-center justify-between text-xs font-medium text-[#181818]"
              >
                <span>{copy.sizeGuide.weightLabel}</span>
                <span className="tabular-nums font-semibold text-[#B08D57]">
                  {weightKg} kg
                </span>
              </label>
              <input
                id="guide-weight"
                type="range"
                min={50}
                max={120}
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="mt-2 w-full accent-[#181818] cursor-pointer"
              />
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#E6E0D6] flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#6E665F]">
                {copy.sizeGuide.recommendedLabel}
              </p>
              <p
                data-testid="recommended-size-output"
                className="font-editorial text-3xl font-semibold text-[#181818] mt-0.5"
              >
                {suggested}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                onApplySize(suggested);
                onClose();
              }}
              className="px-5 py-2.5 bg-[#181818] text-[#F8F6F1] hover:bg-[#2C2824] text-xs font-medium tracking-wide cursor-pointer"
            >
              {copy.sizeGuide.applyBtn} ({suggested})
            </button>
          </div>
        </div>

        {/* Measurement Table */}
        {sizeSystem === 'apparel' && (
          <div className="mt-6">
            <h3 className="text-xs uppercase tracking-[0.14em] text-[#6E665F] font-semibold mb-3">
              {copy.sizeGuide.tableTitle}
            </h3>
            <div className="bg-white border border-[#E6E0D6] overflow-x-auto">
              <table className="w-full text-xs text-start">
                <thead className="bg-[#F2EDE3] text-[#181818] border-b border-[#E6E0D6]">
                  <tr>
                    <th className="py-2.5 px-3 text-start font-semibold">
                      {copy.sizeGuide.sizeCol}
                    </th>
                    <th className="py-2.5 px-3 text-start font-semibold">
                      {copy.sizeGuide.chestCol}
                    </th>
                    <th className="py-2.5 px-3 text-start font-semibold">
                      {copy.sizeGuide.heightCol}
                    </th>
                    <th className="py-2.5 px-3 text-start font-semibold">
                      {copy.sizeGuide.weightCol}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E0D6] tabular-nums text-[#6E665F]">
                  {APPAREL_CHART.map((row) => (
                    <tr
                      key={row.size}
                      className={
                        row.size === suggested
                          ? 'bg-[#B08D57]/12 text-[#181818] font-medium'
                          : ''
                      }
                    >
                      <td className="py-2.5 px-3 font-semibold text-[#181818]">
                        {row.size}
                      </td>
                      <td className="py-2.5 px-3">{row.chest}</td>
                      <td className="py-2.5 px-3">{row.height}</td>
                      <td className="py-2.5 px-3">{row.weight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
