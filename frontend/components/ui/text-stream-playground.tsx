"use client";

import { useState, type FormEvent } from "react";
import { useObject } from "@ai-sdk/react";
import { z } from "zod";
import { UIComponentRenderer } from "@/store/renderer";
import { ComponentErrorBoundary } from "./component-error-boundary";
import { generatedComponentSchema, generatedUiSchema } from "@/store/schema";

export function TextStreamPlayground() {
  const [prompt, setPrompt] = useState(
    "Seçili şirketi ve para birimini gösteren bir ekran oluştur.",
  );

  const { object, submit, isLoading, error, stop, clear } = useObject({
    api: "http://127.0.0.1:3000/api/chat/ask-ui-stream",
    schema: generatedUiSchema,
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = prompt.trim();

    if (!message || isLoading) {
      return;
    }

    clear();
    submit(message);
    setPrompt("");
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-6">
      <h1 className="text-2xl font-semibold">
        Structured Output Streaming Playground
      </h1>

      <form onSubmit={handleSubmit} className="space-y-3">
        <label htmlFor="prompt" className="block font-medium">
          Nasıl bir UI oluşturulsun?
        </label>

        <textarea
          id="prompt"
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          className="w-full rounded-lg border p-3"
          rows={3}
          required
        />

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={isLoading || !prompt.trim()}
            className="rounded-lg bg-primary px-4 py-2 text-primary-foreground disabled:opacity-50"
          >
            Oluştur
          </button>

          {isLoading && (
            <button
              type="button"
              onClick={stop}
              className="rounded-lg border px-4 py-2"
            >
              Durdur
            </button>
          )}
        </div>
      </form>

      {error && (
        <p role="alert" className="text-red-500">
          {error.message}
        </p>
      )}

      <section aria-live="polite" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">AI tarafından üretilen JSON</h2>

          {isLoading && (
            <span className="text-sm text-muted-foreground">
              JSON oluşturuluyor...
            </span>
          )}
        </div>

        <pre className="min-h-40 overflow-auto whitespace-pre-wrap rounded-lg border bg-muted p-4 text-sm">
          {object ? JSON.stringify(object, null, 2) : "Henüz JSON üretilmedi."}
        </pre>
      </section>

      <section className="space-y-3">
        <h2 className="font-semibold">Generated UI Preview</h2>

        {object?.title && (
          <h3 className="text-xl font-semibold">{object.title}</h3>
        )}

        <div className="space-y-3">
          {object?.components?.map((component, index) => {
            const result = generatedComponentSchema.safeParse(component);

            if (!result.success) {
              return (
                <div
                  key={index}
                  className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground"
                >
                  Component {index + 1} hazırlanıyor...
                </div>
              );
            }

            return (
              <div key={result.data.id} className="rounded-lg border p-4">
                <ComponentErrorBoundary
                  key={`${result.data.id}`}
                  componentId={result.data.id}
                >
                  <UIComponentRenderer definition={result.data} />
                </ComponentErrorBoundary>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
