import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export default function GlassCard({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "glass rounded-2xl border border-border bg-white/[0.02]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
