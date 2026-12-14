"use client";
import * as Dropdown from "@radix-ui/react-dropdown-menu";
import { cn } from "@/lib/utils";

export const DropdownMenu = Dropdown.Root;
export const DropdownMenuTrigger = Dropdown.Trigger;

export function DropdownMenuContent({ className, ...props }) {
  return (
    <Dropdown.Portal>
      <Dropdown.Content
        align="end"
        sideOffset={8}
        className={cn("z-50 min-w-52 rounded-2xl border border-border bg-card p-2 text-fg shadow-xl", className)}
        {...props}
      />
    </Dropdown.Portal>
  );
}

export function DropdownMenuItem({ className, ...props }) {
  return (
    <Dropdown.Item
      className={cn("block cursor-pointer rounded-lg px-3 py-2 text-sm outline-none data-[highlighted]:bg-border/60", className)}
      {...props}
    />
  );
}
