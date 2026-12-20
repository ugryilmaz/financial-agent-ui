"use client";

import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

import { useStore } from "zustand";

import { createGenerativeUIStore, type GenerativeUIStore } from "./store";

type GenerativeUIStoreApi = ReturnType<typeof createGenerativeUIStore>;

const GenerativeUIStoreContext = createContext<GenerativeUIStoreApi | null>(
  null,
);

export function GenerativeUIStoreProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [store] = useState(() => createGenerativeUIStore());

  return (
    <GenerativeUIStoreContext.Provider value={store}>
      {children}
    </GenerativeUIStoreContext.Provider>
  );
}

export function useGenerativeUIStore<T>(
  selector: (state: GenerativeUIStore) => T,
): T {
  const store = useGenerativeUIStoreApi();

  return useStore(store, selector);
}

export function useGenerativeUIStoreApi() {
  const store = useContext(GenerativeUIStoreContext);

  if (!store) {
    throw new Error("Store Provider içerisinde kullanılmalıdır.");
  }

  return store;
}
