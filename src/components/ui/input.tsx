import * as React from "react";
import { cn } from "cn";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-10 w-full min-w-0 rounded-md border border-line-control bg-card px-3 py-1 text-base transition-[color,border-color,box-shadow] duration-200 outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/35 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/25 md:text-sm pointer-coarse:h-11 classic:aria-invalid:focus-visible:ring-ring classic:aria-invalid:focus-visible:ring-offset-2 classic:aria-invalid:focus-visible:ring-offset-background",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
