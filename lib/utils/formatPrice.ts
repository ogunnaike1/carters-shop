import { site } from "@/config/site";

/** Format a price in minor units (cents/kobo) using the configured currency. */
export function formatPrice(minor: number, currency: string = site.currency) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: minor % 100 === 0 ? 0 : 2,
  }).format(minor / 100);
}
