import { Province } from '../../types';

// Canadian Tax Rates 2026
// GST: Goods and Services Tax
// PST: Provincial Sales Tax
// HST: Harmonized Sales Tax
// Note: We use a combined percentage for simplicity in this MVP
export const CANADIAN_TAX_RATES: Record<Province, number> = {
  AB: 0.05, // 5% GST
  BC: 0.12, // 5% GST + 7% PST
  MB: 0.12, // 5% GST + 7% PST
  NB: 0.15, // 15% HST
  NL: 0.15, // 15% HST
  NS: 0.15, // 15% HST
  NT: 0.05, // 5% GST
  NU: 0.05, // 5% GST
  ON: 0.13, // 13% HST
  PE: 0.15, // 15% HST
  QC: 0.14975, // 5% GST + 9.975% QST
  SK: 0.11, // 5% GST + 6% PST
  YT: 0.05, // 5% GST
};

export const calculateTaxes = (subtotalInCents: number, province: Province) => {
  const rate = CANADIAN_TAX_RATES[province];
  return Math.round(subtotalInCents * rate);
};

export const formatPrice = (cents: number) => {
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
  }).format(cents / 100);
};

// Flat rate shipping for the MVP, could be dynamic later
export const calculateShipping = (subtotalInCents: number) => {
  // Free shipping over $100
  if (subtotalInCents >= 10000) {
    return 0;
  }
  return 1500; // $15.00 flat rate shipping under $100
};
