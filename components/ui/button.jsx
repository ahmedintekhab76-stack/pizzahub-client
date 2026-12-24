import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

// One button component, many motions.
// - "variant" gives every button a base motion (shine / slide / underline)
// - "fx" adds an extra personality: pulse, glow, wiggle, arrow, jelly, shake, key
export const buttonVariants = cva(
  "fx-ripple inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        default: "fx-shine bg-ember text-white shadow-[0_10px_28px_-10px_rgba(238,90,30,0.7)] hover:-translate-y-0.5 hover:brightness-110",
        outline: "fx-slide border border-border bg-card text-fg",
        ghost: "text-fg hover:bg-border/50",
      },
      size: { default: "h-11 px-6", sm: "h-9 px-4", icon: "size-10" },
      fx: {
        none: "",
        pulse: "fx-pulse",
        glow: "fx-glow",
        wiggle: "fx-wiggle",
        arrow: "fx-arrow",
        jelly: "fx-jelly",
        shake: "fx-shake",
        key: "fx-key",
      },
    },
    compoundVariants: [{ variant: "ghost", size: ["default", "sm"], className: "fx-underline" }],
    defaultVariants: { variant: "default", size: "default", fx: "none" },
  }
);

export function Button({ className, variant, size, fx, asChild = false, ...props }) {
  const Component = asChild ? Slot : "button";
  return <Component className={cn(buttonVariants({ variant, size, fx }), className)} {...props} />;
}
