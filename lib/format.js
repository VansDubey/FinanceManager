export const APP_CURRENCY = process.env.NEXT_PUBLIC_CURRENCY || "USD";

export function formatCurrency(value, options = {}) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: APP_CURRENCY,
    maximumFractionDigits: 2,
    ...options,
  }).format(Number(value) || 0);
}
