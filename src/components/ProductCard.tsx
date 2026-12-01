import React, { useState } from 'react';
import {
  FALLBACK_PRODUCT_IMAGE,
  type DapperProduct,
  type ProductColor,
} from '../data/products';
import type { CopyDictionary, Language } from '../data/translations';
import { formatDZD } from '../utils/pricing';

interface ProductCardProps {
  product: DapperProduct;
  lang: Language;
  copy: CopyDictionary;
  onSelectProduct: (
    product: DapperProduct,
    color?: ProductColor,
    size?: string
  ) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  copy,
  onSelectProduct,
}) => {
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [imgSrc, setImgSrc] = useState<string>(product.imageUrl);

  const productName = lang === 'ar' ? product.nameAr : product.nameFr;
  const categoryLabel = lang === 'ar' ? product.categoryLabelAr : product.categoryLabelFr;
  const stockLabel =
    product.stockStatus === 'low_stock' ? copy.catalog.lowStock : copy.catalog.inStock;

  return (
    <article
      className="group bg-white border border-[#E6E0D6] flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#B08D57]/60"
      data-testid={`product-card-${product.id}`}
    >
      {/* 3:4 Portrait Studio Photograph Slot */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFEAE0] border-b border-[#E6E0D6]">
        <button
          type="button"
          onClick={() => onSelectProduct(product, selectedColor, product.sizes[0])}
          className="block w-full h-full text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B08D57]"
          aria-label={`${productName} — ${copy.catalog.orderNow}`}
        >
          <img
            src={imgSrc}
            alt={productName}
            referrerPolicy="no-referrer"
            onError={() => {
              if (imgSrc !== FALLBACK_PRODUCT_IMAGE) {
                setImgSrc(FALLBACK_PRODUCT_IMAGE);
              }
            }}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </button>

        {/* Hover Quick-Select Sizes Overlay (Desktop) */}
        <div className="hidden sm:flex absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#181818]/85 via-[#181818]/65 to-transparent opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 items-center justify-between gap-2">
          <span className="text-[11px] uppercase tracking-[0.12em] text-[#EAE3D2] shrink-0">
            {copy.catalog.quickSizes}
          </span>
          <div className="flex items-center gap-1 flex-wrap justify-end">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => onSelectProduct(product, selectedColor, size)}
                className="min-w-[28px] px-2 py-1 text-[11px] font-medium bg-[#F8F6F1] text-[#181818] hover:bg-[#B08D57] hover:text-white transition-colors cursor-pointer"
                aria-label={`${productName} ${size}`}
              >
                {size === 'Taille Unique' ? 'Unique' : size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.12em] uppercase">
            <span className="text-[#6E665F] truncate">{categoryLabel}</span>
            <span
              className={`shrink-0 font-semibold ${
                product.stockStatus === 'low_stock' ? 'text-[#5B1E26]' : 'text-[#3D4A3A]'
              }`}
            >
              {stockLabel}
            </span>
          </div>

          <h3 className="mt-2 font-editorial text-xl font-semibold text-[#181818] leading-snug">
            <button
              type="button"
              onClick={() => onSelectProduct(product, selectedColor, product.sizes[0])}
              className="text-start hover:text-[#B08D57] transition-colors cursor-pointer"
            >
              {productName}
            </button>
          </h3>

          {/* Interactive Color Swatches */}
          <div className="mt-3 flex items-center gap-2">
            {product.colors.map((color) => {
              const active = color.id === selectedColor.id;
              const colorName = lang === 'ar' ? color.nameAr : color.nameFr;
              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  title={colorName}
                  aria-label={`${productName} - ${colorName}`}
                  aria-pressed={active}
                  className={`w-5 h-5 rounded-full border transition-transform cursor-pointer ${
                    active
                      ? 'ring-2 ring-offset-2 ring-[#181818] border-[#181818]/40 scale-105'
                      : 'border-[#181818]/25 hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              );
            })}
            <span className="ms-1 text-xs text-[#6E665F] truncate">
              {lang === 'ar' ? selectedColor.nameAr : selectedColor.nameFr}
            </span>
          </div>
        </div>

        {/* Price & Action Baseline */}
        <div className="pt-3 border-t border-[#E6E0D6]/80 flex items-center justify-between gap-3">
          <span className="text-base font-semibold text-[#181818] tabular-nums">
            {formatDZD(product.priceDzd, lang)}
          </span>

          <button
            type="button"
            onClick={() => onSelectProduct(product, selectedColor, product.sizes[0])}
            className="px-4 py-2 text-xs font-medium tracking-wide bg-[#F8F6F1] border border-[#E6E0D6] text-[#181818] hover:bg-[#181818] hover:text-[#F8F6F1] hover:border-[#181818] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.catalog.orderNow}
          </button>
        </div>
      </div>
    </article>
  );
};
