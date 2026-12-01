import React from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import type { CopyDictionary, Language } from '../data/translations';
import { formatDZD } from '../utils/pricing';
import type { OrderSubmissionResult } from '../utils/orderSubmission';

interface OrderReceiptModalProps {
  result: OrderSubmissionResult | null;
  lang: Language;
  copy: CopyDictionary;
  onClose: () => void;
}

export const OrderReceiptModal: React.FC<OrderReceiptModalProps> = ({
  result,
  lang,
  copy,
  onClose,
}) => {
  if (!result) return null;

  const { payload, orderRef } = result;
  const whatsappText = encodeURIComponent(
    `Bonjour DAPPER Algérie, voici ma référence de commande ${orderRef} (${payload.product} - ${payload.size} - ${payload.wilaya}). Total COD: ${payload.totalPrice} DA.`
  );
  const whatsappUrl = `https://wa.me/213550000000?text=${whatsappText}`;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="receipt-title"
    >
      <div
        className="fixed inset-0 bg-[#181818]/60 backdrop-blur-xs"
        onClick={onClose}
      />

      <div
        data-testid="order-receipt-ticket"
        className="relative z-10 w-full max-w-xl bg-[#F8F6F1] border border-[#B08D57] shadow-2xl p-6 sm:p-8 max-h-[92vh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.sizeGuide.close}
          className="absolute top-4 end-4 p-2 text-[#6E665F] hover:text-[#181818] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center pb-5 border-b border-[#E6E0D6]">
          <CheckCircle2 className="w-9 h-9 text-[#3D4A3A] mx-auto mb-3" />
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#B08D57] font-semibold">
            {copy.receipt.kicker}
          </p>
          <h2
            id="receipt-title"
            className="mt-1.5 font-editorial text-3xl font-semibold text-[#181818]"
          >
            {copy.receipt.title}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#6E665F] leading-relaxed">
            {copy.receipt.subtitle}
          </p>
        </div>

        {/* Luxury Digital Ticket Summary */}
        <div className="mt-5 bg-white border border-[#E6E0D6] p-5 space-y-3 text-sm">
          <div className="flex justify-between items-center pb-2.5 border-b border-[#E6E0D6]">
            <span className="text-xs uppercase tracking-wider text-[#6E665F]">
              {copy.receipt.refLabel}
            </span>
            <span
              data-testid="receipt-order-ref"
              className="font-semibold tracking-wider text-[#181818] tabular-nums"
            >
              {orderRef}
            </span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-[#6E665F]">{copy.receipt.customerLabel}</span>
            <span className="font-medium text-[#181818] text-end">
              {payload.customerName}
            </span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-[#6E665F]">{copy.receipt.phoneLabel}</span>
            <span className="font-medium text-[#181818] tabular-nums">
              {payload.phone}
            </span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-[#6E665F]">{copy.receipt.destinationLabel}</span>
            <span className="font-medium text-[#181818] text-end">
              {payload.wilaya}
            </span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-[#6E665F]">{copy.receipt.deliveryLabel}</span>
            <span className="font-medium text-[#181818] text-end">
              {payload.deliveryType}
            </span>
          </div>

          <div className="pt-2.5 border-t border-[#E6E0D6]">
            <p className="text-xs uppercase tracking-wider text-[#6E665F] mb-1">
              {copy.receipt.itemsLabel}
            </p>
            <p className="text-sm font-medium text-[#181818]">
              {payload.product} · {payload.color} · {payload.size} (×{payload.quantity})
            </p>
          </div>

          <div className="pt-3 border-t border-[#E6E0D6] flex items-center justify-between">
            <span className="font-semibold text-[#181818]">
              {copy.receipt.codTotalLabel}
            </span>
            <span className="text-lg font-semibold text-[#181818] tabular-nums">
              {formatDZD(payload.totalPrice, lang)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 border border-[#181818]/30 bg-white text-[#181818] hover:border-[#181818] text-xs font-medium whitespace-nowrap transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#3D4A3A] shrink-0" />
            <span>{copy.receipt.whatsappBtn}</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-3 bg-[#181818] text-[#F8F6F1] hover:bg-[#2C2824] text-xs font-semibold tracking-wide whitespace-nowrap cursor-pointer"
          >
            {copy.receipt.continueBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
