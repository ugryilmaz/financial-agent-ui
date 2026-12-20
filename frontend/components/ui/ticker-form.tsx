"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TickerFormProps } from "@/store/schema";
import { useUIAction } from "@/store/actions";
import { z } from "zod";

export const tickerFormSchema = z.object({
  ticker: z.enum(["AAPL", "MSFT"], {
    error: "Şirket kodu AAPL veya MSFT olmalıdır.",
  }),
});

export type TickerFormValues = z.infer<typeof tickerFormSchema>;

export function TickerForm({
  title,
  label,
  placeholder,
  submitLabel,
  submitAction,
}: TickerFormProps) {
  const executeAction = useUIAction();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TickerFormValues>({
    resolver: zodResolver(tickerFormSchema),
    defaultValues: {
      ticker: "AAPL",
    },
    mode: "onSubmit",
  });

  function onSubmit(values: TickerFormValues) {
    executeAction({
      type: submitAction.type,
      value: values.ticker,
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h3>{title}</h3>

      <label htmlFor="company-ticker">{label}</label>

      <input
        id="company-ticker"
        type="text"
        placeholder={placeholder}
        aria-invalid={Boolean(errors.ticker)}
        {...register("ticker")}
      />

      {errors.ticker && <p role="alert">{errors.ticker.message}</p>}

      <button type="submit">{submitLabel}</button>
    </form>
  );
}
