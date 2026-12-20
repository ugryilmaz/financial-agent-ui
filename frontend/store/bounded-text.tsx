"use client";

import { useStateBinding } from "./binding";
import { BoundTextProps } from "./schema";

export function BoundText({ label, binding }: BoundTextProps) {
  const value = useStateBinding<string>(binding);

  /*if (binding.path === "/selectedTicker") {
    throw new Error("Test amaçlı render hatası");
  }*/
  return (
    <p>
      {label}: <strong>{value}</strong>
    </p>
  );
}
