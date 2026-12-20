"use client";

import { catchError, type ErrorInfo } from "next/error";

function ComponentErrorFallback(
  props: { componentId: string },
  { error, retry }: ErrorInfo,
) {
  const message =
    error instanceof Error ? error.message : "Bilinmeyen bir hata oluştu.";

  return (
    <div
      role="alert"
      className="rounded-lg border border-dashed border-red-300 p-4"
    >
      <p className="font-medium">
        Component gösterilemedi: {props.componentId}
      </p>

      <p className="text-sm text-muted-foreground">{message}</p>

      <button
        type="button"
        onClick={() => retry()}
        className="mt-3 rounded-lg border px-3 py-2"
      >
        Tekrar dene
      </button>
    </div>
  );
}

export const ComponentErrorBoundary = catchError(ComponentErrorFallback);
