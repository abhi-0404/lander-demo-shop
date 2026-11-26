import { FLAG_KEYS } from "../flagKeys";
import { useVariant } from "../flags";

export function CheckoutButton() {
  const variant = useVariant(FLAG_KEYS.checkoutCta);
  if (variant === "get-everyones-times") {
    return <button className="cta cta-everyone">Get everyone&apos;s times</button>;
  }
  return <button className="cta cta-invite">Copy invite link</button>;
}
