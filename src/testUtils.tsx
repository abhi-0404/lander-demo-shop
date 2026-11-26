import { FlagsmithContext } from "@flagsmith/flagsmith/react";
import type { IFlagsmith } from "@flagsmith/flagsmith/types";
import type { ReactElement } from "react";
import { renderToString } from "react-dom/server";

/** Render a component with a fake Flagsmith client serving the given flag values. */
export function renderWithFlags(
  ui: ReactElement,
  flags: Record<string, { value: string | boolean | number | null; enabled: boolean }>,
): string {
  const fake = {
    eventsEnabled: false,
    getAllFlags: () => flags,
    getContext: () => ({}),
    getValue: (key: string) => flags[key]?.value ?? null,
    hasFeature: (key: string) => flags[key]?.enabled ?? false,
    getTrait: () => undefined,
    log: () => undefined,
  } as unknown as IFlagsmith;
  return renderToString(<FlagsmithContext.Provider value={fake}>{ui}</FlagsmithContext.Provider>);
}
