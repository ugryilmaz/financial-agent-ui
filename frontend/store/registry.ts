import type { ComponentType } from "react";
import { UIComponentDefinition } from "./schema";
import { BoundText } from "./bounded-text";
import { ActionButton } from "@/components/ui/action-button";
import { TickerForm } from "@/components/ui/ticker-form";

type PropsFor<T extends UIComponentDefinition["type"]> = Extract<
  UIComponentDefinition,
  { type: T }
>["props"];

type ComponentRegistry = {
  [T in UIComponentDefinition["type"]]: ComponentType<PropsFor<T>>;
};

export const componentRegistry = {
  "bound-text": BoundText,
  "action-button": ActionButton,
  "ticker-form": TickerForm,
} satisfies ComponentRegistry;
