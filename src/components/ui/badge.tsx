import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Slot } from "radix-ui";

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-sm border border-transparent px-1.5 schematic:h-6 schematic:py-0.5 text-xs font-medium whitespace-nowrap schematic:px-2 transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-violet-soft text-violet-ink [a]:hover:bg-violet-soft/80",
        secondary: "bg-stone text-secondary-foreground [a]:hover:bg-stone/80",
        destructive:
          "bg-status-error-soft text-destructive focus-visible:ring-destructive/20 [a]:hover:bg-status-error-soft/70",
        outline:
          "border-border bg-card text-foreground [a]:hover:bg-accent [a]:hover:text-foreground",
        ghost: "hover:bg-accent hover:text-muted-foreground",
        link: "text-violet-ink underline underline-offset-4 schematic:no-underline schematic:hover:underline",
        ember: "bg-ember-soft text-ember-ink",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span";

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
