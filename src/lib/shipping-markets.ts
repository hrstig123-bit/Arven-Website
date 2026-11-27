/**
 * Shipping markets for checkout preparation UI.
 *
 * Status is intentionally a placeholder until ARVEN confirms which countries
 * will be supported. Do not treat this list as a live shipping promise.
 */

export type ShippingMarket = {
  code: string;
  name: string;
};

/** Explicit marker for UI copy — markets are not confirmed. */
export const shippingMarketsStatus = "placeholder" as const;

/**
 * Temporary layout list for form testing only.
 * Replace when supplier fulfilment regions are confirmed.
 */
export const shippingMarkets: ShippingMarket[] = [
  { code: "DK", name: "Denmark" },
  { code: "SE", name: "Sweden" },
  { code: "NO", name: "Norway" },
  { code: "DE", name: "Germany" },
  { code: "NL", name: "Netherlands" },
  { code: "GB", name: "United Kingdom" },
];
