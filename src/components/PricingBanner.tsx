import { FLAG_KEYS } from "../flagKeys";
import { useVariant } from "../flags";

export function PricingBanner() {
  const variant = useVariant(FLAG_KEYS.pricingBanner);
  if (variant === "savings-banner") {
    return <aside className="banner">Save 20 percent when you pay yearly.</aside>;
  }
  return null;
}
