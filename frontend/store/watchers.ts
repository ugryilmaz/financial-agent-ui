"use client";

import { useEffect } from "react";

import { getValueByPointer } from "@/lib/json-pointer";
import { useGenerativeUIStoreApi } from "./provider";
import { UIWatcher } from "./schema";

export function useUIWatchers(watchers: UIWatcher[]) {
  const store = useGenerativeUIStoreApi();

  useEffect(() => {
    const unsubscribers = watchers.map((watcher) =>
      store.subscribe(
        (state) => getValueByPointer(state, watcher.watch.path),
        (currentValue, previousValue) => {
          switch (watcher.effect.type) {
            case "log-state-change":
              console.info(
                `[UI Watcher: ${watcher.id}] ${watcher.effect.message}`,
                {
                  previousValue,
                  currentValue,
                },
              );
              break;
          }
        },
      ),
    );

    return () => {
      unsubscribers.forEach((unsubscribe) => unsubscribe());
    };
  }, [store, watchers]);
}
