import flagsmith from "@flagsmith/flagsmith";
import { FlagsmithProvider } from "@flagsmith/flagsmith/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { flagsmithOptions } from "./flags";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FlagsmithProvider flagsmith={flagsmith} options={flagsmithOptions()}>
      <App />
    </FlagsmithProvider>
  </StrictMode>,
);
