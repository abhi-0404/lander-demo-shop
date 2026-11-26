# lander-demo-shop

A small Vite + React + TypeScript shop ("Overlap Lite") with four Flagsmith flags wired in. It is the demo target for
[Lander](https://github.com/abhi-0404/lander-flagsmith): Lander finishes experiments that are already running here and
opens a pull request that removes the losing branch from the code.

## Flags

| Flag | Kind | Where it is used |
|---|---|---|
| `checkout_cta` | multivariate: control `copy-invite`, variant `get-everyones-times` | `src/components/CheckoutButton.tsx` |
| `pricing_banner` | multivariate: control `no-banner`, variant `savings-banner` | `src/components/PricingBanner.tsx` |
| `signup_steps` | multivariate: control `three-step`, variant `one-step` | `src/components/SignupForm.tsx`, `OneStepSignup.tsx`, `ThreeStepSignup.tsx` |
| `maintenance_mode` | standard kill switch, no experiment | `src/components/Maintenance.tsx` (Lander must leave it alone) |

Flag keys live in `src/flagKeys.ts`. `src/flags.ts` sets up the Flagsmith provider (identity from `?user=`) and
`useVariant(key)`, which records exposures when the visitor is in a running experiment.

## Run it

```
pnpm install
pnpm test      # Vitest, every branch of every flagged component
pnpm build     # type check and production build
pnpm dev       # needs .env, see below
```

Copy `.env.example` to `.env` and set `VITE_FLAGSMITH_ENVIRONMENT_ID` to the client-side key of your Flagsmith
environment. Without it the app renders the control branches. Tests need no key. The flags are created by Lander's
seed command (`pnpm seed --env staging` in lander-flagsmith).

## Code references (optional)

`.github/workflows/flagsmith-code-references.yml` sends flag usage locations (file and line, never source code) to
Flagsmith. It runs only after you set the repository variable `FLAGSMITH_PROJECT_ID` and the secret
`FLAGSMITH_CODE_REFERENCES_API_KEY`.

## License

MIT
