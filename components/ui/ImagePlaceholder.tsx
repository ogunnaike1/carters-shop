import { cn } from "@/lib/utils/cn";

/** Neutral block shown only when an image cannot be verified. Never reference an unverified URL. */
export function ImagePlaceholder({ label = "Image coming soon", className }: { label?: string; className?: string }) {
  return (
    <div role="img" aria-label={label} className={cn("flex h-full w-full items-end bg-sand p-4", className)}>
      <span className="meta text-muted">{label}</span>
    </div>
  );
}
