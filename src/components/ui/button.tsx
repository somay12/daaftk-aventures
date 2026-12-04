import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-[color,background-color,border-color,transform] duration-150 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-accent text-accent-foreground hover:bg-accent/90",
        primary:
          "bg-gradient-to-r from-primary to-cyan text-white hover:opacity-95",
        outline:
          "border border-border bg-background/60 text-foreground backdrop-blur-sm hover:bg-muted",
        ghost: "text-foreground hover:bg-muted",
        secondary: "bg-muted text-foreground hover:bg-muted/80",
      },
      size: {
        default: "h-11 min-h-[44px] px-6",
        sm: "h-10 min-h-[44px] px-4 text-xs",
        lg: "h-12 min-h-[48px] px-7 text-base",
        icon: "size-11 min-h-[44px] min-w-[44px]",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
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
    return <Comp suppressHydrationWarning className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
