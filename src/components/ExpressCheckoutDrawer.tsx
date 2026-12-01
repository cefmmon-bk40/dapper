import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Minus,
  Plus,
  Ruler,
  ShoppingBag,
  Truck,
  X,
} from 'lucide-react';
import {
  FALLBACK_PRODUCT_IMAGE,
  type DapperProduct,
  type ProductColor,
} from '../data/products';
import { ALGERIAN_WILAYAS } from '../data/wilayas';
import type { CopyDictionary, Language } from '../data/translations';
import {
  buildGoogleSheetsPayload,
  calculateFreeShippingProgress,
  calculateOrderTotal,
  calculateShippingCost,
  formatDZD,
  recommendSize,
  validateAlgerianPhone,
  type DeliveryType,
} from '../utils/pricing';
import {
  submitOrderToDapper,
  type OrderSubmissionResult,
} from '../utils/orderSubmission';
import { SizeGuideModal } from './SizeGuideModal';

interface ExpressCheckoutDrawerProps {
  product: DapperProduct | null;
  initialColor?: ProductColor;
  initialSize?: string;
  lang: Language;
  copy: CopyDictionary;
  onClose: () => void;
  onAddToBag: (
    product: DapperProduct,
    color: ProductColor,
    size: string,
    quantity: number
  ) => void;
  onOrderSuccess: (result: OrderSubmissionResult) => void;
}

export const ExpressCheckoutDrawer: React.FC<ExpressCheckoutDrawerProps> = ({
  product,
  initialColor,
  initialSize,
  lang,
  copy,
  onClose,
  onAddToBag,
  onOrderSuccess,
}) => {
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [quantity, setQuantity] = useState<number>(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [heightInput, setHeightInput] = useState(178);
  const [weightInput, setWeightInput] = useState(76);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [imgSrc, setImgSrc] = useState<string>(FALLBACK_PRODUCT_IMAGE);

  // Express Checkout Form State
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [wilayaCode, setWilayaCode] = useState('16');
  const [deliveryType, setDeliveryType] = useState<DeliveryType>(
    'Stop-Desk (Bureau Yalidine/ZR)'
  );
  const [communeNote, setCommuneNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (product) {
      setSelectedColor(initialColor || product.colors[0]);
      setSelectedSize(
        initialSize && product.sizes.includes(initialSize)
          ? initialSize
          : product.sizes.includes('M')
            ? 'M'
            : product.sizes[0]
      );
      setQuantity(1);
      setFormError(null);
      setAddedFeedback(false);
      setAssistantOpen(false);
      setImgSrc(product.imageUrl);
    }
  }, [product, initialColor, initialSize]);

  if (!product || !selectedColor) return null;

  const productName = lang === 'ar' ? product.nameAr : product.nameFr;
  const productDesc = lang === 'ar' ? product.descriptionAr : product.descriptionFr;
  const productMaterial = lang === 'ar' ? product.materialAr : product.materialFr;
  const colorLabel = lang === 'ar' ? selectedColor.nameAr : selectedColor.nameFr;

  const subtotal = product.priceDzd * quantity;
  const shippingCost = calculateShippingCost(wilayaCode, deliveryType, subtotal);
  const totalPrice = calculateOrderTotal(subtotal, shippingCost);
  const shippingProgress = calculateFreeShippingProgress(subtotal);
  const inlineRecommendedSize = recommendSize(
    heightInput,
    weightInput,
    product.sizeSystem
  );

  const phoneIsClean = phone.trim().length === 0 || validateAlgerianPhone(phone);

  const handleAddToBagClick = () => {
    onAddToBag(product, selectedColor, selectedSize, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleExpressSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setFormError(null);

    if (!customerName.trim() || !validateAlgerianPhone(phone) || !wilayaCode) {
      setFormError(copy.drawer.requiredError);
      return;
    }

    setIsSubmitting(true);

    const payload = buildGoogleSheetsPayload({
      customerName,
      phone,
      wilayaCode,
      deliveryType,
      productName: product.nameFr,
      colorName: selectedColor.nameFr,
      size: selectedSize,
      quantity,
      unitPrice: product.priceDzd,
      communeNote,
    });

    const result = await submitOrderToDapper(payload);
    setIsSubmitting(false);

    if (result.success) {
      onOrderSuccess(result);
    } else {
      setFormError(result.error || copy.drawer.requiredError);
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex justify-end"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pdp-drawer-title"
      >
        <div
          className="fixed inset-0 bg-[#181818]/50 backdrop-blur-xs"
          onClick={onClose}
        />

        <div className="relative z-10 w-full max-w-2xl bg-[#F8F6F1] h-full shadow-2xl border-s border-[#E6E0D6] flex flex-col">
          {/* Top Drawer Bar with Scarcity Indicator */}
          <div className="px-5 sm:px-7 py-3.5 bg-white border-b border-[#E6E0D6] flex items-center justify-between gap-4 shrink-0">
            <div className="min-w-0">
              <p className="text-[11px] tracking-[0.12em] uppercase text-[#5B1E26] font-semibold truncate">
                ● {copy.drawer.scarcityStatus}
              </p>
              <p className="text-[11px] text-[#6E665F] mt-0.5 truncate">
                {copy.drawer.dispatchNote}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.sizeGuide.close}
              className="p-2 -me-2 text-[#181818] hover:text-[#B08D57] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 pb-28 lg:pb-8 space-y-6">
            {/* Free Shipping Progress Bar */}
            <div className="bg-white border border-[#E6E0D6] px-4 py-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#181818]">
                  <Truck className="w-3.5 h-3.5 text-[#B08D57] shrink-0" />
                  <span>
                    {shippingProgress.unlocked
                      ? copy.drawer.freeShippingUnlocked
                      : `${copy.drawer.freeShippingRemainingPrefix} ${formatDZD(
                          shippingProgress.remaining,
                          lang
                        )} ${copy.drawer.freeShippingRemainingSuffix}`}
                  </span>
                </span>
                <span className="tabular-nums text-[11px] font-semibold text-[#B08D57]">
                  {shippingProgress.progressPct}%
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full bg-[#EFEAE0] overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    shippingProgress.unlocked ? 'bg-[#3D4A3A]' : 'bg-[#B08D57]'
                  }`}
                  style={{ width: `${shippingProgress.progressPct}%` }}
                />
              </div>
            </div>

            {/* Product Summary Block */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
              <div className="sm:col-span-5 aspect-[3/4] bg-[#EFEAE0] border border-[#E6E0D6] overflow-hidden">
                <img
                  src={imgSrc}
                  alt={productName}
                  referrerPolicy="no-referrer"
                  onError={() => {
                    if (imgSrc !== FALLBACK_PRODUCT_IMAGE) {
                      setImgSrc(FALLBACK_PRODUCT_IMAGE);
                    }
                  }}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="sm:col-span-7">
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E665F]">
                  {lang === 'ar' ? product.categoryLabelAr : product.categoryLabelFr}
                </p>
                <h2
                  id="pdp-drawer-title"
                  className="mt-1 font-editorial text-2xl sm:text-3xl font-semibold text-[#181818]"
                >
                  {productName}
                </h2>
                <p className="mt-2 text-xl font-semibold text-[#181818] tabular-nums">
                  {formatDZD(product.priceDzd, lang)}
                </p>
                <p className="mt-3 text-xs sm:text-sm text-[#6E665F] leading-relaxed">
                  {productDesc}
                </p>
                <p className="mt-2 text-xs text-[#4A3525] font-medium">
                  {productMaterial}
                </p>
              </div>
            </div>

            {/* Variant Selectors + Inline Size Assistant */}
            <div className="bg-white border border-[#E6E0D6] p-5 space-y-5">
              {/* Color Selector */}
              <div>
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <span className="uppercase tracking-[0.14em] text-[#6E665F] font-semibold">
                    {copy.drawer.colorLabel}
                  </span>
                  <span className="font-medium text-[#181818]">{colorLabel}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {product.colors.map((color) => {
                    const active = color.id === selectedColor.id;
                    const cName = lang === 'ar' ? color.nameAr : color.nameFr;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 border text-xs transition-colors cursor-pointer ${
                          active
                            ? 'border-[#181818] bg-[#F8F6F1] text-[#181818] font-semibold'
                            : 'border-[#E6E0D6] bg-white text-[#6E665F] hover:border-[#181818]/40'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-[#181818]/25 shrink-0"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span>{cName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selector + Quick Inline Assistant */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2.5">
                  <span className="uppercase tracking-[0.14em] text-[#6E665F] font-semibold">
                    {copy.drawer.sizeLabel}:{' '}
                    <strong className="text-[#181818]">{selectedSize}</strong>
                  </span>
                  {product.sizeSystem !== 'onesize' && (
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setAssistantOpen((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B08D57] hover:text-[#181818] underline underline-offset-4 cursor-pointer"
                      >
                        <Ruler className="w-3.5 h-3.5" />
                        <span>{copy.drawer.sizeAssistantToggle}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSizeGuideOpen(true)}
                        className="text-xs text-[#6E665F] hover:text-[#181818] underline underline-offset-4 cursor-pointer"
                      >
                        {copy.drawer.sizeGuideBtn}
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const active = size === selectedSize;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        aria-pressed={active}
                        className={`min-w-[46px] px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#181818] text-[#F8F6F1] border-[#181818]'
                            : 'bg-white text-[#181818] border-[#E6E0D6] hover:border-[#181818]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {/* Inline 1-Click Size Assistant */}
                {assistantOpen && product.sizeSystem !== 'onesize' && (
                  <div className="mt-4 p-4 bg-[#F8F6F1] border border-[#B08D57]/50 space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="inline-height"
                          className="block text-[11px] font-medium text-[#6E665F] mb-1"
                        >
                          {copy.sizeGuide.heightLabel}
                        </label>
                        <input
                          id="inline-height"
                          type="number"
                          min={150}
                          max={210}
                          value={heightInput}
                          onChange={(e) =>
                            setHeightInput(Number(e.target.value) || 175)
                          }
                          className="w-full px-3 py-1.5 text-sm bg-white border border-[#E6E0D6] tabular-nums"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="inline-weight"
                          className="block text-[11px] font-medium text-[#6E665F] mb-1"
                        >
                          {copy.sizeGuide.weightLabel}
                        </label>
                        <input
                          id="inline-weight"
                          type="number"
                          min={45}
                          max={140}
                          value={weightInput}
                          onChange={(e) =>
                            setWeightInput(Number(e.target.value) || 75)
                          }
                          className="w-full px-3 py-1.5 text-sm bg-white border border-[#E6E0D6] tabular-nums"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-1">
                      <span className="text-xs text-[#181818]">
                        {copy.sizeGuide.recommendedLabel}:{' '}
                        <strong className="text-sm text-[#B08D57]">
                          {inlineRecommendedSize}
                        </strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedSize(inlineRecommendedSize);
                          setAssistantOpen(false);
                        }}
                        className="px-3.5 py-1.5 bg-[#181818] text-[#F8F6F1] text-xs font-medium cursor-pointer"
                      >
                        {copy.sizeGuide.applyBtn} ({inlineRecommendedSize})
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Quantity & Secondary Add to Bag */}
              <div className="pt-3 border-t border-[#E6E0D6] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs uppercase tracking-[0.14em] text-[#6E665F] font-semibold">
                    {copy.drawer.quantityLabel}
                  </span>
                  <div className="inline-flex items-center border border-[#E6E0D6] bg-[#F8F6F1]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Diminuer la quantité"
                      className="p-2 text-[#181818] hover:bg-[#E6E0D6]/50 cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span
                      data-testid="drawer-qty"
                      className="w-9 text-center text-sm font-semibold tabular-nums"
                    >
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      aria-label="Augmenter la quantité"
                      className="p-2 text-[#181818] hover:bg-[#E6E0D6]/50 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddToBagClick}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-[#181818] text-[#181818] hover:bg-[#181818] hover:text-[#F8F6F1] transition-colors text-xs font-medium cursor-pointer"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#3D4A3A]" />
                      <span>{copy.drawer.addedToBag}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>{copy.drawer.addToBag}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Embedded 15-Second Express Checkout Form */}
            <form
              ref={formRef}
              onSubmit={handleExpressSubmit}
              className="bg-white border border-[#B08D57]/55 p-5 sm:p-6 space-y-4"
            >
              <div className="pb-3 border-b border-[#E6E0D6]">
                <h3 className="font-editorial text-2xl font-semibold text-[#181818]">
                  {copy.drawer.expressTitle}
                </h3>
                <p className="text-xs text-[#6E665F] mt-1">
                  {copy.drawer.expressSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="express-name"
                    className="block text-xs font-medium text-[#181818] mb-1.5"
                  >
                    {copy.drawer.fullNameLabel} *
                  </label>
                  <input
                    id="express-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={copy.drawer.fullNamePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border border-[#E6E0D6] text-[#181818] focus:outline-none focus:border-[#181818]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="express-phone"
                    className="block text-xs font-medium text-[#181818] mb-1.5"
                  >
                    {copy.drawer.phoneLabel} *
                  </label>
                  <input
                    id="express-phone"
                    type="tel"
                    inputMode="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={copy.drawer.phonePlaceholder}
                    className={`w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border text-[#181818] tabular-nums focus:outline-none ${
                      phoneIsClean
                        ? 'border-[#E6E0D6] focus:border-[#181818]'
                        : 'border-[#5B1E26]'
                    }`}
                  />
                  {!phoneIsClean && (
                    <p className="mt-1 text-[11px] text-[#5B1E26]">
                      {copy.drawer.phoneInvalid}
                    </p>
                  )}
                </div>
              </div>

              {/* 58 Wilayas Selector */}
              <div>
                <label
                  htmlFor="express-wilaya"
                  className="block text-xs font-medium text-[#181818] mb-1.5"
                >
                  {copy.drawer.wilayaLabel} *
                </label>
                <select
                  id="express-wilaya"
                  value={wilayaCode}
                  onChange={(e) => setWilayaCode(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border border-[#E6E0D6] text-[#181818] focus:outline-none focus:border-[#181818]"
                >
                  {ALGERIAN_WILAYAS.map((w) => (
                    <option key={w.code} value={w.code}>
                      {w.code} - {lang === 'ar' ? w.nameAr : w.nameFr}
                    </option>
                  ))}
                </select>
              </div>

              {/* Delivery Mode Toggle */}
              <div>
                <span className="block text-xs font-medium text-[#181818] mb-1.5">
                  {copy.drawer.deliveryModeLabel}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(
                    [
                      {
                        type: 'Stop-Desk (Bureau Yalidine/ZR)' as DeliveryType,
                        label: copy.drawer.stopDesk,
                        sub: copy.drawer.stopDeskSub,
                        fee: calculateShippingCost(
                          wilayaCode,
                          'Stop-Desk (Bureau Yalidine/ZR)',
                          subtotal
                        ),
                      },
                      {
                        type: 'À Domicile' as DeliveryType,
                        label: copy.drawer.homeDelivery,
                        sub: copy.drawer.homeDeliverySub,
                        fee: calculateShippingCost(
                          wilayaCode,
                          'À Domicile',
                          subtotal
                        ),
                      },
                    ] as const
                  ).map((option) => {
                    const active = deliveryType === option.type;
                    return (
                      <button
                        key={option.type}
                        type="button"
                        onClick={() => setDeliveryType(option.type)}
                        aria-pressed={active}
                        className={`p-3 border text-start transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                          active
                            ? 'border-[#181818] bg-[#181818] text-[#F8F6F1]'
                            : 'border-[#E6E0D6] bg-[#F8F6F1] text-[#181818] hover:border-[#181818]/50'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold truncate">
                            {option.label}
                          </p>
                          <p
                            className={`text-[11px] mt-0.5 ${
                              active ? 'text-[#D8B882]' : 'text-[#6E665F]'
                            }`}
                          >
                            {option.sub}
                          </p>
                        </div>
                        <span className="text-xs font-semibold tabular-nums shrink-0">
                          {option.fee === 0
                            ? copy.drawer.freeLabel
                            : formatDZD(option.fee, lang)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Note / Commune */}
              <div>
                <label
                  htmlFor="express-note"
                  className="block text-xs font-medium text-[#181818] mb-1.5"
                >
                  {copy.drawer.noteLabel}
                </label>
                <input
                  id="express-note"
                  type="text"
                  value={communeNote}
                  onChange={(e) => setCommuneNote(e.target.value)}
                  placeholder={copy.drawer.notePlaceholder}
                  className="w-full px-3.5 py-2 text-sm bg-[#F8F6F1] border border-[#E6E0D6] text-[#181818] focus:outline-none focus:border-[#181818]"
                />
              </div>

              {/* Live COD Breakdown */}
              <div className="pt-3 border-t border-[#E6E0D6] space-y-1.5 text-sm">
                <div className="flex justify-between text-[#6E665F]">
                  <span>
                    {copy.drawer.subtotal} ({quantity}×)
                  </span>
                  <span className="tabular-nums">{formatDZD(subtotal, lang)}</span>
                </div>
                <div className="flex justify-between text-[#6E665F]">
                  <span>{copy.drawer.shipping}</span>
                  <span
                    data-testid="express-shipping-fee"
                    className={`tabular-nums ${
                      shippingCost === 0 ? 'text-[#3D4A3A] font-semibold' : ''
                    }`}
                  >
                    {shippingCost === 0
                      ? copy.drawer.freeLabel
                      : formatDZD(shippingCost, lang)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-semibold text-[#181818] pt-2 border-t border-[#E6E0D6]/70">
                  <span>{copy.drawer.total}</span>
                  <span data-testid="express-total-price" className="tabular-nums">
                    {formatDZD(totalPrice, lang)}
                  </span>
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="text-xs text-[#5B1E26] bg-[#5B1E26]/8 border border-[#5B1E26]/30 px-3 py-2"
                >
                  {formError}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-5 bg-[#181818] text-[#F8F6F1] hover:bg-[#2C2824] disabled:opacity-60 transition-colors text-sm font-semibold tracking-wide cursor-pointer"
              >
                {isSubmitting
                  ? copy.drawer.submitting
                  : `${copy.drawer.confirmCta} — ${formatDZD(totalPrice, lang)}`}
              </button>
            </form>
          </div>

          {/* Mobile Sticky Bottom Bar inside Drawer */}
          <div className="lg:hidden absolute inset-x-0 bottom-0 bg-[#181818] text-[#F8F6F1] px-4 py-3 border-t border-[#2A2621] flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] text-[#D8B882] uppercase tracking-wider">
                {copy.drawer.total}
              </p>
              <p className="text-sm font-semibold tabular-nums">
                {formatDZD(totalPrice, lang)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                if (customerName.trim() && validateAlgerianPhone(phone)) {
                  handleExpressSubmit();
                } else {
                  formRef.current?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="px-5 py-2.5 bg-[#B08D57] text-[#181818] font-semibold text-xs tracking-wide whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copy.drawer.mobileStickyCta}
            </button>
          </div>
        </div>
      </div>

      <SizeGuideModal
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        sizeSystem={product.sizeSystem}
        copy={copy}
        onApplySize={(size) => setSelectedSize(size)}
      />
    </>
  );
};
