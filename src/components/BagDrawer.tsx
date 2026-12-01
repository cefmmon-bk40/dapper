import React, { useState } from 'react';
import { Minus, Plus, Trash2, Truck, X } from 'lucide-react';
import type { DapperProduct, ProductColor } from '../data/products';
import { ALGERIAN_WILAYAS } from '../data/wilayas';
import type { CopyDictionary, Language } from '../data/translations';
import {
  buildGoogleSheetsPayload,
  calculateFreeShippingProgress,
  calculateLookBundlePricing,
  calculateOrderTotal,
  calculateShippingCost,
  formatDZD,
  validateAlgerianPhone,
  type DeliveryType,
} from '../utils/pricing';
import {
  submitOrderToDapper,
  type OrderSubmissionResult,
} from '../utils/orderSubmission';

export interface BagItem {
  key: string;
  product: DapperProduct;
  color: ProductColor;
  size: string;
  quantity: number;
}

interface BagDrawerProps {
  isOpen: boolean;
  items: BagItem[];
  isLookBundle: boolean;
  lang: Language;
  copy: CopyDictionary;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
  onOrderSuccess: (result: OrderSubmissionResult) => void;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  isOpen,
  items,
  isLookBundle,
  lang,
  copy,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
  onOrderSuccess,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [wilayaCode, setWilayaCode] = useState('16');
  const [deliveryType, setDeliveryType] = useState<DeliveryType>(
    'Stop-Desk (Bureau Yalidine/ZR)'
  );
  const [communeNote, setCommuneNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const rawSubtotal = items.reduce(
    (sum, item) => sum + item.product.priceDzd * item.quantity,
    0
  );
  const bundlePricing = isLookBundle
    ? calculateLookBundlePricing(rawSubtotal)
    : null;
  const effectiveSubtotal = bundlePricing
    ? bundlePricing.discountedTotal
    : rawSubtotal;

  const shippingCost = calculateShippingCost(
    wilayaCode,
    deliveryType,
    effectiveSubtotal
  );
  const totalPrice = calculateOrderTotal(effectiveSubtotal, shippingCost);
  const shippingProgress = calculateFreeShippingProgress(effectiveSubtotal);
  const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (items.length === 0) return;
    if (!customerName.trim() || !validateAlgerianPhone(phone) || !wilayaCode) {
      setError(copy.drawer.requiredError);
      return;
    }

    setSubmitting(true);

    const productSummary = items
      .map((i) => `${i.product.nameFr} (${i.color.nameFr}, ${i.size}) x${i.quantity}`)
      .join(' + ');
    const colorSummary = items.map((i) => i.color.nameFr).join(' / ');
    const sizeSummary = items.map((i) => i.size).join(' / ');

    const payload = buildGoogleSheetsPayload({
      customerName,
      phone,
      wilayaCode,
      deliveryType,
      productName: isLookBundle
        ? `Pack Tenue Complète (-15%): ${productSummary}`
        : productSummary,
      colorName: colorSummary,
      size: sizeSummary,
      quantity: totalQty,
      unitPrice: effectiveSubtotal / Math.max(1, totalQty),
      subtotalOverride: effectiveSubtotal,
      communeNote,
    });

    const result = await submitOrderToDapper(payload);
    setSubmitting(false);

    if (result.success) {
      onClearBag();
      onOrderSuccess(result);
    } else {
      setError(result.error || copy.drawer.requiredError);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#181818]/50 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-lg bg-[#F8F6F1] h-full shadow-2xl border-s border-[#E6E0D6] flex flex-col">
        <div className="px-6 py-4 bg-white border-b border-[#E6E0D6] flex items-center justify-between">
          <h2
            id="bag-drawer-title"
            className="font-editorial text-2xl font-semibold text-[#181818]"
          >
            {copy.bag.title} ({totalQty})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.sizeGuide.close}
            className="p-2 -me-2 text-[#181818] hover:text-[#B08D57] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-editorial text-2xl text-[#181818]">
                {copy.bag.emptyTitle}
              </p>
              <p className="mt-2 text-sm text-[#6E665F]">{copy.bag.emptyDesc}</p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-6 py-3 bg-[#181818] text-[#F8F6F1] text-xs font-medium tracking-wide cursor-pointer"
              >
                {copy.bag.browseBtn}
              </button>
            </div>
          ) : (
            <>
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

              <div className="divide-y divide-[#E6E0D6] bg-white border border-[#E6E0D6]">
                {items.map((item) => {
                  const name =
                    lang === 'ar' ? item.product.nameAr : item.product.nameFr;
                  const cName =
                    lang === 'ar' ? item.color.nameAr : item.color.nameFr;
                  return (
                    <div
                      key={item.key}
                      className="p-4 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.product.imageUrl}
                          alt={name}
                          referrerPolicy="no-referrer"
                          className="w-12 h-14 object-cover border border-[#E6E0D6] shrink-0"
                        />
                        <div className="min-w-0">
                          <h3 className="font-editorial text-lg font-semibold text-[#181818] truncate">
                            {name}
                          </h3>
                          <p className="text-xs text-[#6E665F] mt-0.5">
                            {cName} · {item.size} ·{' '}
                            {formatDZD(item.product.priceDzd, lang)}
                          </p>
                          <div className="mt-2 flex items-center gap-3">
                            <div className="inline-flex items-center border border-[#E6E0D6] bg-[#F8F6F1]">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, -1)}
                                aria-label="Diminuer"
                                className="p-1.5 text-[#181818] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-semibold tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, 1)}
                                aria-label="Augmenter"
                                className="p-1.5 text-[#181818] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              className="inline-flex items-center gap-1 text-[11px] text-[#6E665F] hover:text-[#5B1E26] cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>{copy.bag.remove}</span>
                            </button>
                          </div>
                        </div>
                      </div>

                      <span className="text-sm font-semibold tabular-nums text-[#181818] shrink-0">
                        {formatDZD(item.product.priceDzd * item.quantity, lang)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <form
                onSubmit={handleCheckout}
                className="bg-white border border-[#B08D57]/55 p-5 space-y-4"
              >
                <h3 className="font-editorial text-xl font-semibold text-[#181818] pb-2 border-b border-[#E6E0D6]">
                  {copy.bag.checkoutTitle}
                </h3>

                <div>
                  <label
                    htmlFor="bag-name"
                    className="block text-xs font-medium text-[#181818] mb-1"
                  >
                    {copy.drawer.fullNameLabel} *
                  </label>
                  <input
                    id="bag-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={copy.drawer.fullNamePlaceholder}
                    className="w-full px-3 py-2 text-sm bg-[#F8F6F1] border border-[#E6E0D6]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bag-phone"
                    className="block text-xs font-medium text-[#181818] mb-1"
                  >
                    {copy.drawer.phoneLabel} *
                  </label>
                  <input
                    id="bag-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={copy.drawer.phonePlaceholder}
                    className="w-full px-3 py-2 text-sm bg-[#F8F6F1] border border-[#E6E0D6] tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bag-wilaya"
                    className="block text-xs font-medium text-[#181818] mb-1"
                  >
                    {copy.drawer.wilayaLabel} *
                  </label>
                  <select
                    id="bag-wilaya"
                    value={wilayaCode}
                    onChange={(e) => setWilayaCode(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#F8F6F1] border border-[#E6E0D6]"
                  >
                    {ALGERIAN_WILAYAS.map((w) => (
                      <option key={w.code} value={w.code}>
                        {w.code} - {lang === 'ar' ? w.nameAr : w.nameFr}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      {
                        type: 'Stop-Desk (Bureau Yalidine/ZR)' as DeliveryType,
                        label: copy.drawer.stopDesk,
                        fee: calculateShippingCost(
                          wilayaCode,
                          'Stop-Desk (Bureau Yalidine/ZR)',
                          effectiveSubtotal
                        ),
                      },
                      {
                        type: 'À Domicile' as DeliveryType,
                        label: copy.drawer.homeDelivery,
                        fee: calculateShippingCost(
                          wilayaCode,
                          'À Domicile',
                          effectiveSubtotal
                        ),
                      },
                    ] as const
                  ).map((opt) => {
                    const active = deliveryType === opt.type;
                    return (
                      <button
                        key={opt.type}
                        type="button"
                        onClick={() => setDeliveryType(opt.type)}
                        className={`p-2.5 border text-start text-xs cursor-pointer ${
                          active
                            ? 'border-[#181818] bg-[#181818] text-[#F8F6F1]'
                            : 'border-[#E6E0D6] bg-[#F8F6F1] text-[#181818]'
                        }`}
                      >
                        <p className="font-semibold truncate">{opt.label}</p>
                        <p className="tabular-nums opacity-85 mt-0.5">
                          {opt.fee === 0
                            ? copy.drawer.freeLabel
                            : formatDZD(opt.fee, lang)}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <input
                  type="text"
                  value={communeNote}
                  onChange={(e) => setCommuneNote(e.target.value)}
                  placeholder={copy.drawer.notePlaceholder}
                  aria-label={copy.drawer.noteLabel}
                  className="w-full px-3 py-2 text-sm bg-[#F8F6F1] border border-[#E6E0D6]"
                />

                <div className="pt-2 border-t border-[#E6E0D6] space-y-1 text-sm">
                  {bundlePricing && (
                    <div className="flex justify-between text-[#5B1E26] font-medium">
                      <span>{copy.bag.bundleDiscountLabel}</span>
                      <span className="tabular-nums">
                        −{formatDZD(bundlePricing.savings, lang)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#6E665F]">
                    <span>{copy.drawer.shipping}</span>
                    <span
                      className={`tabular-nums ${
                        shippingCost === 0 ? 'text-[#3D4A3A] font-semibold' : ''
                      }`}
                    >
                      {shippingCost === 0
                        ? copy.drawer.freeLabel
                        : formatDZD(shippingCost, lang)}
                    </span>
                  </div>
                  <div className="flex justify-between font-semibold text-[#181818]">
                    <span>{copy.drawer.total}</span>
                    <span className="tabular-nums">{formatDZD(totalPrice, lang)}</span>
                  </div>
                </div>

                {error && (
                  <p className="text-xs text-[#5B1E26]" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 bg-[#181818] text-[#F8F6F1] hover:bg-[#2C2824] text-sm font-semibold cursor-pointer"
                >
                  {submitting
                    ? copy.drawer.submitting
                    : `${copy.drawer.confirmCta} — ${formatDZD(totalPrice, lang)}`}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
