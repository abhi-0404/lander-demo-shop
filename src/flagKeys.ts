/**
 * Flag keys, in one place. A seed reset that creates suffixed flags (for example
 * checkout_cta_r2) rewrites this file on a throwaway branch.
 */
export const FLAG_KEYS = {
  checkoutCta: "checkout_cta",
  pricingBanner: "pricing_banner",
  signupSteps: "signup_steps",
  maintenanceMode: "maintenance_mode",
} as const;

export type FlagKey = (typeof FLAG_KEYS)[keyof typeof FLAG_KEYS];
