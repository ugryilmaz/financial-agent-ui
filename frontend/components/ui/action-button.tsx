"use client";

import { useUIAction } from "@/store/actions";
import { ActionButtonProps } from "@/store/schema";

export function ActionButton({ label, action }: ActionButtonProps) {
  const executeAction = useUIAction();

  return (
    <button type="button" onClick={() => executeAction(action)}>
      {label}
    </button>
  );
}
