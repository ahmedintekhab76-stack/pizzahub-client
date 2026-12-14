import { cn } from "@/lib/utils";

const field =
  "w-full rounded-xl border border-border bg-card px-3.5 py-2.5 text-sm text-fg outline-none placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20";

export function Input({ className, ...props }) {
  return <input className={cn(field, className)} {...props} />;
}
export function Textarea({ className, ...props }) {
  return <textarea className={cn(field, "min-h-24", className)} {...props} />;
}
export function NativeSelect({ className, ...props }) {
  return <select className={cn(field, className)} {...props} />;
}
// A label with its input inside, so clicking the text focuses the input
export function Field({ label, children, className }) {
  return (
    <label className={cn("block space-y-1.5 text-sm font-semibold", className)}>
      <span>{label}</span>
      <span className="block font-normal">{children}</span>
    </label>
  );
}
