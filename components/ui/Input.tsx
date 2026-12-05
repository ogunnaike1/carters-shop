import { forwardRef, useId, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; hideLabel?: boolean };

export const Input = forwardRef<HTMLInputElement, Props>(function Input({ label, error, hideLabel, className, id, ...rest }, ref) {
  const auto = useId();
  const inputId = id ?? auto;
  return (
    <div className="w-full">
      <label htmlFor={inputId} className={cn("meta-label mb-2 block text-muted", hideLabel && "sr-only")}>
        {label}
      </label>
      <input
        ref={ref}
        id={inputId}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-err` : undefined}
        className={cn(
          "h-12 w-full rounded-xs border bg-porcelain px-4 text-[15px] text-bucktrout placeholder:text-muted/70",
          error ? "border-burgundy" : "border-line focus:border-bucktrout",
          className,
        )}
        {...rest}
      />
      {error && (
        <p id={`${inputId}-err`} role="alert" className="mt-1.5 text-sm text-burgundy">
          {error}
        </p>
      )}
    </div>
  );
});
