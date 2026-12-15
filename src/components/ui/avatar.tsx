import * as React from "react";
import { cn } from "@/lib/utils";

export const Avatar = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => (
  <span className={cn("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full", className)} {...props} />
);
export const AvatarFallback = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => (
  <span
    className={cn("flex h-full w-full items-center justify-center rounded-full border border-border bg-muted", className)}
    {...props}
  />
);
