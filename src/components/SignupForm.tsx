import { FLAG_KEYS } from "../flagKeys";
import { useVariant } from "../flags";
import { OneStepSignup } from "./OneStepSignup";
import { ThreeStepSignup } from "./ThreeStepSignup";

export function SignupForm() {
  const variant = useVariant(FLAG_KEYS.signupSteps);
  if (variant === "one-step") {
    return <OneStepSignup />;
  }
  return <ThreeStepSignup />;
}
