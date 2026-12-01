import React from 'react';
import { Star } from 'lucide-react';
import type { CopyDictionary } from '../data/translations';

interface CustomerReviewsProps {
  copy: CopyDictionary;
}

export const CustomerReviews: React.FC<CustomerReviewsProps> = ({ copy }) => {
  return (
    <section className="py-14 sm:py-16 bg-white border-t border-[#E6E0D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E6E0D6]">
          <div>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#B08D57] font-semibold">
              {copy.reviews.kicker}
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#181818]">
              {copy.reviews.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#6E665F]">
            {copy.reviews.ratingSummary}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {copy.reviews.items.map((review) => (
            <article
              key={`${review.name}-${review.city}`}
              className="bg-[#F8F6F1] border border-[#E6E0D6] p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center gap-1 text-[#B08D57]" aria-label="5 sur 5 étoiles">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm text-[#181818] leading-relaxed">
                  “{review.quote}”
                </p>
              </div>

              <div className="pt-4 border-t border-[#E6E0D6]/80 flex items-center justify-between gap-2 text-xs">
                <div>
                  <p className="font-semibold text-[#181818]">{review.name}</p>
                  <p className="text-[#6E665F]">{review.city}</p>
                </div>
                <span className="text-[11px] text-[#4A3525] font-medium text-end truncate max-w-[160px]">
                  {review.item}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
