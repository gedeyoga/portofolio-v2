"use client";

import { useEffect } from "react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div
      role="alert"
      className="mx-auto w-full max-w-content px-(--layout-gutter) py-(--layout-section-y)"
    >
      <p className="text-label text-subtle">ERROR</p>
      <h1 className="text-display-sm mt-5 text-fg-default">
        Something went wrong loading this page.
      </h1>
      <p className="text-body mt-6 max-w-prose text-muted">
        The content could not be loaded. Try again, or come back in a moment.
      </p>
      <button
        type="button"
        onClick={reset}
        className="motion-interactive text-ui mt-8 inline-flex min-h-(--target-touch) items-center border border-line-default px-5 text-fg-default hover:border-strong"
      >
        Try again
      </button>
    </div>
  );
}
