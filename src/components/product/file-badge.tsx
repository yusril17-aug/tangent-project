import { cn } from "@/lib/cn";
import type { FileBadgeProps } from "@/types";

export function FileBadge({ format, className, ...props }: FileBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center",
        "px-2 py-0.5",
        "font-mono text-xs font-medium uppercase tracking-wider",
        "bg-tangent-surface text-tangent-deep",
        "border border-tangent-deep",
        className
      )}
      {...props}
    >
      {format}
    </span>
  );
}
