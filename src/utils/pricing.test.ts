import test from 'node:test';
import assert from 'node:assert/strict';
import { ALGERIAN_WILAYAS } from '../data/wilayas';
import { DAPPER_PRODUCTS } from '../data/products';
import {
  buildGoogleSheetsPayload,
  calculateFreeShippingProgress,
  calculateLookBundlePricing,
  calculateOrderTotal,
  calculateShippingCost,
  formatDZD,
  recommendSize,
  validateAlgerianPhone,
} from './pricing';

test('catalog contains 9 signature DAPPER products with real photographic URLs', () => {
  assert.equal(DAPPER_PRODUCTS.length, 9);
  for (const product of DAPPER_PRODUCTS) {
    assert.ok(product.imageUrl.startsWith('/src/assets/images/'));
  }
  assert.equal(DAPPER_PRODUCTS[0].priceDzd, 11900);
  assert.equal(DAPPER_PRODUCTS[1].priceDzd, 13500);
});

test('wilayas dataset covers all 58 Algerian wilayas from 01 to 58', () => {
  assert.equal(ALGERIAN_WILAYAS.length, 58);
  assert.equal(ALGERIAN_WILAYAS[0].code, '01');
  assert.equal(ALGERIAN_WILAYAS[15].code, '16');
  assert.equal(ALGERIAN_WILAYAS[57].code, '58');
});

test('shipping fees match Desk/Home below 15,000 DA and become 0 DA at or above 15,000 DA', () => {
  assert.equal(calculateShippingCost('16', 'Stop-Desk (Bureau Yalidine/ZR)', 11900), 400);
  assert.equal(calculateShippingCost('16', 'À Domicile', 11900), 600);
  assert.equal(calculateShippingCost('01', 'Stop-Desk (Bureau Yalidine/ZR)', 13500), 600);
  assert.equal(calculateShippingCost('01', 'À Domicile', 13500), 900);
  assert.equal(calculateShippingCost('01', 'À Domicile', 15000), 0);
  assert.equal(calculateShippingCost('16', 'Stop-Desk (Bureau Yalidine/ZR)', 20650), 0);
});

test('free shipping progress and look bundle -15% math are accurate', () => {
  const below = calculateFreeShippingProgress(11900);
  assert.equal(below.unlocked, false);
  assert.equal(below.remaining, 3100);

  const above = calculateFreeShippingProgress(20650);
  assert.equal(above.unlocked, true);
  assert.equal(above.remaining, 0);
  assert.equal(above.progressPct, 100);

  const bundle = calculateLookBundlePricing(24300);
  assert.equal(bundle.originalTotal, 24300);
  assert.equal(bundle.discountedTotal, 20650);
  assert.equal(bundle.savings, 3650);
});

test('order total and DZD formatting compute cleanly', () => {
  assert.equal(calculateOrderTotal(11900, 400), 12300);
  assert.equal(formatDZD(12300, 'fr'), '12 300 DA');
  assert.equal(formatDZD(5400, 'ar'), '5 400 د.ج');
});

test('Algerian mobile phone validation handles spaces and rejects invalid prefixes', () => {
  assert.equal(validateAlgerianPhone('0550 12 34 56'), true);
  assert.equal(validateAlgerianPhone('0661223344'), true);
  assert.equal(validateAlgerianPhone('0770-99-88-77'), true);
  assert.equal(validateAlgerianPhone('0440123456'), false);
  assert.equal(validateAlgerianPhone('05501234'), false);
});

test('size recommender returns accurate apparel and shoe sizes', () => {
  assert.equal(recommendSize(170, 62, 'apparel'), 'S');
  assert.equal(recommendSize(178, 72, 'apparel'), 'M');
  assert.equal(recommendSize(181, 80, 'apparel'), 'L');
  assert.equal(recommendSize(186, 94, 'apparel'), 'XL');
  assert.equal(recommendSize(190, 108, 'apparel'), 'XXL');
  assert.equal(recommendSize(180, 75, 'shoes'), '42');
  assert.equal(recommendSize(180, 75, 'onesize'), 'Taille Unique');
});

test('buildGoogleSheetsPayload preserves all required Google Sheet columns', () => {
  const payload = buildGoogleSheetsPayload({
    customerName: 'Yacine Benali',
    phone: '0550 12 34 56',
    wilayaCode: '16',
    deliveryType: 'Stop-Desk (Bureau Yalidine/ZR)',
    productName: 'Trench Coat Ceinturé Héritage',
    colorName: 'Marine',
    size: 'L',
    quantity: 1,
    unitPrice: 11900,
    communeNote: 'Hydra',
    orderRef: '#DAP-4821',
    timestamp: '2026-12-01T10:00:00.000Z',
  });

  assert.equal(payload.boutique, 'DAPPER');
  assert.equal(payload.orderRef, '#DAP-4821');
  assert.equal(payload.customerName, 'Yacine Benali');
  assert.equal(payload.phone, '0550123456');
  assert.equal(payload.wilaya, '16 - Alger');
  assert.equal(payload.deliveryType, 'Stop-Desk (Bureau Yalidine/ZR)');
  assert.equal(payload.product, 'Trench Coat Ceinturé Héritage');
  assert.equal(payload.color, 'Marine');
  assert.equal(payload.size, 'L');
  assert.equal(payload.quantity, 1);
  assert.equal(payload.shippingCost, 400);
  assert.equal(payload.totalPrice, 12300);
  assert.equal(payload.timestamp, '2026-12-01T10:00:00.000Z');
  assert.equal(payload.communeNote, 'Hydra');
});
