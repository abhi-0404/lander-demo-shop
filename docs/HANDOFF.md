# HANDOFF: lander-demo-shop

Last updated: 2026-11-25 (Phase 0 pre-work). This is the target repo Lander lands experiments in. It is deliberately small and deliberately has dead-able code.

## What exists

A Vite + React + TypeScript app ("Overlap Lite") with four Flagsmith flags wired through `@flagsmith/flagsmith/react`:

| Flag | Kind | Code Lander will later change |
|---|---|---|
| `checkout_cta` | multivariate: control `copy-invite`, variant `get-everyones-times` | `src/components/CheckoutButton.tsx`: `if (variant === "get-everyones-times")` |
| `pricing_banner` | multivariate: control `no-banner`, variant `savings-banner` | `src/components/PricingBanner.tsx` |
| `signup_steps` | multivariate: control `three-step`, variant `one-step` | `src/components/SignupForm.tsx`, plus dead-able `OneStepSignup.tsx` and `ThreeStepSignup.tsx` |
| `maintenance_mode` | standard kill switch, no experiment ("not mine") | `src/components/Maintenance.tsx` (must be left alone) |

- Flag keys live in `src/flagKeys.ts` (a seed reset that creates suffixed flags rewrites this file on a throwaway branch).
- `src/flags.ts`: provider options (`enableEvents: true`, identity from `?user=`) and `useVariant(key)`, built on `useExperiment` so exposures are recorded when the
  visitor is enrolled in a running experiment. Variant values equal variant keys.
- Tests (Vitest, `renderToString` with a fake Flagsmith client from `src/testUtils.tsx`): one file per component, 9 tests, every branch.
- `.github/workflows/flagsmith-code-references.yml`: Flagsmith code references collector (`Flagsmith/ci` v1.0.0). Input and secret names are UNVERIFIED, check
  them against the Flagsmith/ci repo before the first run. Needs repo variable `FLAGSMITH_PROJECT_ID` and secret `FLAGSMITH_CODE_REFERENCES_API_KEY`.
- No ESLint, by request.

## Dependencies

`react 19.2.4`, `react-dom 19.2.4`, `@flagsmith/flagsmith ^12.6.0` (floor 12.4.0), `vite 7.3.8`, `vitest 4.1.12`, `typescript ^7.0.2`, `@types/react ^19.3.0`,
`@types/react-dom ^19.3.0`, `@types/node ^22.20.5`, `@vitejs/plugin-react 5.2.0`.
Note: `@vitejs/plugin-react` 6.x needs Vite 8 (it imports `vite/internal`), so it is held at 5.2.0 while Vite is pinned to 7.3.8.
`pnpm-workspace.yaml` only carries `allowBuilds: esbuild: true` (pnpm 12 otherwise fails on esbuild's install script).

## How to run

```
pnpm install
pnpm test      # vitest run
pnpm build     # tsc --noEmit && vite build
pnpm dev       # only when you want to look at it; needs .env with VITE_FLAGSMITH_ENVIRONMENT_ID
```

## What needs keys

`.env` with `VITE_FLAGSMITH_ENVIRONMENT_ID` (client-side key of the environment). Without it the app renders the control branches. Tests need nothing.
The flags themselves are created by `lander-flagsmith`: `pnpm seed --env staging`.

## What is left

- Create the GitHub repo (only when the owner asks), add the code references secret and variable.
- Rehearsal PRs from Lander must be closed, never merged. Keep one untouched set of flags for the final take.
- Optional: a little CSS so the screen recording looks good.
