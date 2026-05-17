import { cn } from "@/lib/cn";
import type { PanelProps } from "@/types";

export function Panel({
  children,
  as: Tag = "div",
  className,
  ...props
}: PanelProps) {
  return (
    <Tag
      className={cn(
        "border border-tangent-deep",
        "bg-tangent-surface",
        "p-6",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
