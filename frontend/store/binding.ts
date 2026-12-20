import { getValueByPointer } from "@/lib/json-pointer";
import { useGenerativeUIStore } from "./provider";
import { StateBinding } from "./schema";

export function useStateBinding<T>(binding: StateBinding): T {
  const { path } = binding;

  const state = useGenerativeUIStore((state) => {
    return getValueByPointer(state, path) as T;
  });

  return state;
}
