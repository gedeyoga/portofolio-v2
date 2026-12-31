export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto w-full max-w-content px-(--layout-gutter) py-(--layout-section-y)"
    >
      <span className="sr-only">Loading…</span>
      <div aria-hidden="true" className="space-y-4">
        <div className="h-[1px] w-full bg-line-default" />
        <div className="h-[1px] w-2/3 bg-line-default" />
      </div>
    </div>
  );
}
