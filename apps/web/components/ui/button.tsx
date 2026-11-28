import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// "default" is Rolex green on light grounds and the accent fill with a
// green-black label on dark panels (UXD-19). The cta tokens switch by scope.
const buttonVariants = cva(
  "lift inline-flex cursor-pointer items-center justify-center gap-2 rounded-pill text-base whitespace-nowrap disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-cta font-semibold text-cta-foreground shadow-[0_0_28px_var(--cta-glow)] hover:bg-cta-hover",
        outline:
          "border border-border bg-transparent text-foreground hover:border-accent hover:text-accent",
        inverse:
          "bg-foreground font-semibold text-background hover:bg-foreground/90",
        ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
        link: "rounded-sm font-semibold text-accent underline-offset-4 hover:underline",
      },
      size: {
        default: "h-12 px-6",
        sm: "h-9 px-4 text-sm",
        icon: "size-9",
        link: "h-auto p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
