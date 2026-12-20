"use client";

import { useGenerativeUIStore } from "./provider";
import { UIAction } from "./schema";

export function useUIAction() {
  const setSelectedTicker = useGenerativeUIStore(
    (state) => state.setSelectedTicker,
  );

  const setDisplayCurrency = useGenerativeUIStore(
    (state) => state.setDisplayCurrency,
  );

  return (action: UIAction) => {
    switch (action.type) {
      case "set-selected-ticker":
        setSelectedTicker(action.value);
        break;

      case "set-display-currency":
        setDisplayCurrency(action.value);
        break;
    }
  };
}
