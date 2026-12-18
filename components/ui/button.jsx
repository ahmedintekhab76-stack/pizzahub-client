import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

// One button style for the whole website
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        default: "bg-ember text-white shadow-[0_10px_28px_-10px_rgba(238,90,30,0.7)] hover:-translate-y-0.5 hover:brightness-110",
        outline: "border border-border bg-card text-fg hover:border-primary hover:text-primary",
        ghost: "text-fg hover:bg-border/50",
      },
      size: { default: "h-11 px-6", sm: "h-9 px-4", icon: "size-10" },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export function Button({ className, variant, size, asChild = false, ...props }) {
  const Component = asChild ? Slot : "button";
  return <Component className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
