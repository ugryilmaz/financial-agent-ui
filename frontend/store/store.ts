import { subscribeWithSelector } from "zustand/middleware";
import { createStore } from "zustand/vanilla";

export type GenerativeUIState = {
  selectedTicker: "AAPL" | "MSFT";
  displayCurrency: "USD" | "TRY";
};

type GenerativeUIActions = {
  setSelectedTicker: (ticker: GenerativeUIState["selectedTicker"]) => void;
  setDisplayCurrency: (currency: GenerativeUIState["displayCurrency"]) => void;
};

export type GenerativeUIStore = GenerativeUIState & GenerativeUIActions;

const defaultInitState: GenerativeUIState = {
  selectedTicker: "AAPL",
  displayCurrency: "USD",
};

export const createGenerativeUIStore = (
  initState: GenerativeUIState = defaultInitState,
) => {
  return createStore<GenerativeUIStore>()(
    subscribeWithSelector((set) => ({
      ...initState,

      setSelectedTicker: (selectedTicker) => set({ selectedTicker }),

      setDisplayCurrency: (displayCurrency) => set({ displayCurrency }),
    })),
  );
};
