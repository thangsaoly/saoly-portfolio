import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../../lib/utils";

const Button = React.forwardRef(
  ({ className, variant = "primary", size = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    const variants = {
      primary:
        "bg-primary hover:bg-primary-hover text-neutral-950 font-semibold shadow-[0_8px_24px_-8px_rgba(251,191,36,0.45)] border-transparent",
      outline:
        "bg-white/[0.02] border-white/15 text-neutral-200 hover:border-primary/70 hover:text-primary hover:bg-white/[0.04]",
      ghost:
        "bg-transparent border-transparent text-neutral-200 hover:bg-neutral-900",
    };

    const sizes = {
      default: "px-6 py-3 text-sm sm:text-[15px]",
      sm: "px-4 py-2 text-sm",
      lg: "px-8 py-4 text-base",
      icon: "w-11 h-11 p-2",
    };

    return (
      <Comp
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] border",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
export { Button };
