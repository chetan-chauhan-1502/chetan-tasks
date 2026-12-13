import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-bold before:size-1.5 before:rounded-full before:bg-current before:content-['']",
  {
    variants: {
      variant: {
        task: "bg-primary/10 text-primary dark:bg-primary/20 dark:text-accent",
        bug: "bg-foreground text-background",
        new: "bg-muted text-foreground",
        progress: "bg-primary/10 text-primary before:animate-pulse-dot dark:bg-primary/20 dark:text-accent",
        complete: "bg-primary text-primary-foreground",
      },
    },
    defaultVariants: { variant: "new" },
  },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
