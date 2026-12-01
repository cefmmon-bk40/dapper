import { getWilayaByCode } from '../data/wilayas';
import type { SizeSystem } from '../data/products';

export type DeliveryType = 'Stop-Desk (Bureau Yalidine/ZR)' | 'À Domicile';

export const FREE_SHIPPING_THRESHOLD = 15000;

export interface OrderSubmissionInput {
  customerName: string;
  phone: string;
  wilayaCode: string;
  deliveryType: DeliveryType;
  productName: string;
  colorName: string;
  size: string;
  quantity: number;
  unitPrice: number;
  subtotalOverride?: number;
  communeNote?: string;
  orderRef?: string;
  timestamp?: string;
}

export interface GoogleSheetsOrderPayload {
  boutique: 'DAPPER';
  orderRef: string;
  customerName: string;
  phone: string;
  wilaya: string;
  deliveryType: DeliveryType;
  product: string;
  color: string;
  size: string;
  quantity: number;
  shippingCost: number;
  totalPrice: number;
  timestamp: string;
  communeNote: string;
}

export function formatDZD(amount: number, lang: 'fr' | 'ar' = 'fr'): string {
  const rounded = Math.max(0, Math.round(amount));
  const formatted = rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return lang === 'ar' ? `${formatted} د.ج` : `${formatted} DA`;
}

export function normalizeAlgerianPhone(rawPhone: string): string {
  return rawPhone.replace(/[\s\-().]/g, '').trim();
}

export function validateAlgerianPhone(rawPhone: string): boolean {
  const clean = normalizeAlgerianPhone(rawPhone);
  return /^0[567]\d{8}$/.test(clean);
}

export function calculateShippingCost(
  wilayaCode: string,
  deliveryType: DeliveryType,
  subtotal = 0
): number {
  if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    return 0;
  }
  const wilaya = getWilayaByCode(wilayaCode);
  if (!wilaya) {
    return deliveryType === 'Stop-Desk (Bureau Yalidine/ZR)' ? 500 : 800;
  }
  return deliveryType === 'Stop-Desk (Bureau Yalidine/ZR)'
    ? wilaya.stopDeskFee
    : wilaya.homeDeliveryFee;
}

export function calculateFreeShippingProgress(subtotal: number): {
  unlocked: boolean;
  remaining: number;
  progressPct: number;
} {
  const safeSubtotal = Math.max(0, subtotal);
  const unlocked = safeSubtotal >= FREE_SHIPPING_THRESHOLD;
  const remaining = unlocked ? 0 : FREE_SHIPPING_THRESHOLD - safeSubtotal;
  const progressPct = Math.min(
    100,
    Math.round((safeSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );
  return { unlocked, remaining, progressPct };
}

export function calculateLookBundlePricing(originalTotal: number): {
  originalTotal: number;
  discountedTotal: number;
  savings: number;
} {
  const discountedTotal = Math.round((originalTotal * 0.85) / 50) * 50;
  const savings = originalTotal - discountedTotal;
  return { originalTotal, discountedTotal, savings };
}

export function calculateOrderTotal(
  subtotal: number,
  shippingCost: number
): number {
  return Math.max(0, Math.round(subtotal) + Math.round(shippingCost));
}

export function recommendSize(
  heightCm: number,
  weightKg: number,
  sizeSystem: SizeSystem = 'apparel'
): string {
  if (sizeSystem === 'onesize') {
    return 'Taille Unique';
  }
  if (sizeSystem === 'shoes') {
    if (heightCm < 170) return '40';
    if (heightCm < 176) return '41';
    if (heightCm < 182) return '42';
    if (heightCm < 188) return '43';
    return '44';
  }

  const score = weightKg * 0.65 + (heightCm - 150) * 0.45;
  if (score < 54) return 'S';
  if (score < 62) return 'M';
  if (score < 70) return 'L';
  if (score < 79) return 'XL';
  return 'XXL';
}

export function generateOrderRef(randomSeed?: number): string {
  const num =
    typeof randomSeed === 'number'
      ? Math.floor(1000 + (Math.abs(randomSeed) % 9000))
      : Math.floor(1000 + Math.random() * 9000);
  return `#DAP-${num}`;
}

export function buildGoogleSheetsPayload(
  input: OrderSubmissionInput
): GoogleSheetsOrderPayload {
  const wilayaInfo = getWilayaByCode(input.wilayaCode);
  const wilayaLabel = wilayaInfo
    ? `${wilayaInfo.code} - ${wilayaInfo.nameFr}`
    : input.wilayaCode;
  const subtotal =
    typeof input.subtotalOverride === 'number'
      ? Math.round(input.subtotalOverride)
      : Math.round(input.unitPrice * input.quantity);
  const shippingCost = calculateShippingCost(
    input.wilayaCode,
    input.deliveryType,
    subtotal
  );
  const totalPrice = calculateOrderTotal(subtotal, shippingCost);

  return {
    boutique: 'DAPPER',
    orderRef: input.orderRef ?? generateOrderRef(),
    customerName: input.customerName.trim(),
    phone: normalizeAlgerianPhone(input.phone),
    wilaya: wilayaLabel,
    deliveryType: input.deliveryType,
    product: input.productName,
    color: input.colorName,
    size: input.size,
    quantity: input.quantity,
    shippingCost,
    totalPrice,
    timestamp: input.timestamp ?? new Date().toISOString(),
    communeNote: (input.communeNote ?? '').trim(),
  };
}
