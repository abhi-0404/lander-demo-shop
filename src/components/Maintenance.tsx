import { useFlags } from "@flagsmith/flagsmith/react";
import { FLAG_KEYS } from "../flagKeys";

/** Kill switch: a standard flag with no experiment. Lander must leave it alone. */
export function Maintenance() {
  const flags = useFlags([FLAG_KEYS.maintenanceMode]);
  if (flags[FLAG_KEYS.maintenanceMode].enabled) {
    return <div role="alert">We are down for maintenance. Back shortly.</div>;
  }
  return null;
}
