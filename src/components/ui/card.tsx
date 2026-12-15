import * as React from "react";
import { cn } from "@/lib/utils";

type DivProps = React.HTMLAttributes<HTMLDivElement>;

export const Card = ({ className, ...props }: DivProps) => (
  <div className={cn("rounded-xl border bg-background text-foreground shadow-sm", className)} {...props} />
);
export const CardHeader = ({ className, ...props }: DivProps) => (
  <div className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
);
export const CardTitle = ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h2 className={cn("font-semibold leading-none tracking-tight", className)} {...props} />
);
export const CardContent = ({ className, ...props }: DivProps) => (
  <div className={cn("p-6 pt-0", className)} {...props} />
);
