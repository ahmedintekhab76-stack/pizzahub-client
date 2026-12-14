import { cn } from "@/lib/utils";

const colors = {
  pending: "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200",
  approved: "bg-green-100 text-green-900 dark:bg-green-900/40 dark:text-green-200",
  accepted: "bg-green-100 text-green-900 dark:bg-green-900/40 dark:text-green-200",
  paid: "bg-green-100 text-green-900 dark:bg-green-900/40 dark:text-green-200",
  rejected: "bg-red-100 text-red-900 dark:bg-red-900/40 dark:text-red-200",
  failed: "bg-red-100 text-red-900 dark:bg-red-900/40 dark:text-red-200",
  premium: "bg-accent text-[#2a1a14]",
};

export function Badge({ variant, className, children }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize",
        colors[variant] || "bg-border/70 text-fg",
        className
      )}
    >
      {children ?? variant}
    </span>
  );
}
