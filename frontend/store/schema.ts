import { z } from "zod";

export const stateBindingSchema = z.strictObject({
  path: z.enum(["/selectedTicker", "/displayCurrency"]),
});

export const boundTextPropsSchema = z.strictObject({
  label: z.string().min(1),
  binding: stateBindingSchema,
});

export const tickerFormPropsSchema = z.strictObject({
  title: z.string().min(1),
  label: z.string().min(1),
  placeholder: z.string().min(1),
  submitLabel: z.string().min(1),
  submitAction: z.strictObject({
    type: z.literal("set-selected-ticker"),
  }),
});

export const uiActionSchema = z.discriminatedUnion("type", [
  z.strictObject({
    type: z.literal("set-selected-ticker"),
    value: z.enum(["AAPL", "MSFT"]),
  }),

  z.strictObject({
    type: z.literal("set-display-currency"),
    value: z.enum(["USD", "TRY"]),
  }),
]);

export const actionButtonPropsSchema = z.strictObject({
  label: z.string().min(1),
  action: uiActionSchema,
});

export const uiComponentSchema = z.discriminatedUnion("type", [
  z.strictObject({
    type: z.literal("bound-text"),
    id: z.string().min(1),
    props: boundTextPropsSchema,
  }),

  z.strictObject({
    type: z.literal("action-button"),
    id: z.string().min(1),
    props: actionButtonPropsSchema,
  }),

  z.strictObject({
    type: z.literal("ticker-form"),
    id: z.string().min(1),
    props: tickerFormPropsSchema,
  }),
]);

export const uiWatcherSchema = z.strictObject({
  id: z.string().min(1),

  watch: z.strictObject({
    path: z.enum(["/selectedTicker", "/displayCurrency"]),
  }),

  effect: z.strictObject({
    type: z.literal("log-state-change"),
    message: z.string().min(1),
  }),
});

export const playgroundUISchema = z.strictObject({
  components: z.array(uiComponentSchema).min(1),
  watchers: z.array(uiWatcherSchema),
});

export const generatedComponentSchema = z.strictObject({
  type: z.literal("bound-text"),
  id: z.string().min(1),
  props: z.strictObject({
    label: z.string().min(1),
    binding: z.strictObject({
      path: z.enum(["/selectedTicker", "/displayCurrency"]),
    }),
  }),
});

export const generatedUiSchema = z
  .strictObject({
    title: z.string().trim().min(1).max(80),
    components: z.array(generatedComponentSchema).min(1).max(8),
  })
  .superRefine((ui, ctx) => {
    const componentIds = new Set<string>();

    ui.components.forEach((component, index) => {
      if (componentIds.has(component.id)) {
        ctx.addIssue({
          code: "custom",
          path: ["components", index, "id"],
          message: "Component ID benzersiz olmalıdır.",
        });
      }

      componentIds.add(component.id);
    });
  });

export type StateBinding = z.infer<typeof stateBindingSchema>;

export type BoundTextProps = z.infer<typeof boundTextPropsSchema>;

export type UIAction = z.infer<typeof uiActionSchema>;

export type ActionButtonProps = z.infer<typeof actionButtonPropsSchema>;

export type UIComponentDefinition = z.infer<typeof uiComponentSchema>;

export type PlaygroundUI = z.infer<typeof playgroundUISchema>;

export type UIWatcher = z.infer<typeof uiWatcherSchema>;

export type TickerFormProps = z.infer<typeof tickerFormPropsSchema>;

export type generatedComponent = z.infer<typeof generatedComponentSchema>;

export type generatedUi = z.infer<typeof generatedUiSchema>;
