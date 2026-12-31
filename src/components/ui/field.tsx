import { cn } from "@/lib/utils/cn";

export type FieldProps = {
  id: string;
  name: string;
  label: string;
  type?: "text" | "email";
  autoComplete?: string;
  inputMode?: "text" | "email";
  hint?: string;
  error?: string;
  required?: boolean;
  textarea?: boolean;
  rows?: number;
  defaultValue?: string;
};

export function Field({
  id,
  name,
  label,
  type = "text",
  autoComplete,
  inputMode,
  hint,
  error,
  required = false,
  textarea = false,
  rows = 6,
  defaultValue,
}: FieldProps) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");
  const classes = cn(
    "motion-interactive w-full border bg-transparent px-sm py-xs text-ui text-fg-default placeholder:text-subtle focus:border-accent",
    error ? "border-accent" : "border-line-default",
  );

  return (
    <div className="flex flex-col gap-3xs">
      <label htmlFor={id} className="text-label text-subtle">
        {label}
        {required && <span className="sr-only"> (required)</span>}
      </label>

      {textarea ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          defaultValue={defaultValue}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          className={cn(classes, "resize-y")}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          autoComplete={autoComplete}
          inputMode={inputMode}
          defaultValue={defaultValue}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          className={classes}
        />
      )}

      {hint && !error && (
        <p id={`${id}-hint`} className="text-caption text-subtle">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="motion-fade text-caption text-accent">
          {error}
        </p>
      )}
    </div>
  );
}
