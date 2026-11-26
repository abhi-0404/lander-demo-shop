import { CheckoutButton } from "./components/CheckoutButton";
import { Maintenance } from "./components/Maintenance";
import { PricingBanner } from "./components/PricingBanner";
import { SignupForm } from "./components/SignupForm";

export function App() {
  return (
    <main>
      <h1>Overlap Lite</h1>
      <Maintenance />
      <PricingBanner />
      <SignupForm />
      <CheckoutButton />
    </main>
  );
}
