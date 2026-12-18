"use client";
import { cn } from "@/lib/utils";

// A card with a soft light that follows the mouse (style: .spot in globals.css)
export function SpotCard({ className, children, ...props }) {
  function move(event) {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
  }
  return (
    <div onPointerMove={move} className={cn("spot rounded-2xl border border-border bg-card", className)} {...props}>
      {children}
    </div>
  );
}
