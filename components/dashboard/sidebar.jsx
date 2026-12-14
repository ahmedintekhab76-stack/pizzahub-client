"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CreditCard, LayoutDashboard, PlusCircle, Receipt, ShoppingBag, Users, UtensilsCrossed, UserRound } from "lucide-react";

const links = {
  vendor: [
    ["/dashboard/vendor", "Overview", LayoutDashboard],
    ["/dashboard/vendor/items", "My Menu Items", UtensilsCrossed],
    ["/dashboard/vendor/items/new", "Add Menu Item", PlusCircle],
    ["/dashboard/vendor/orders", "Customer Orders", ShoppingBag],
    ["/dashboard/vendor/subscription", "Subscription", CreditCard],
  ],
  customer: [
    ["/dashboard/customer", "Overview", LayoutDashboard],
    ["/dashboard/customer/orders", "My Orders", ShoppingBag],
  ],
  admin: [
    ["/dashboard/admin", "Overview", LayoutDashboard],
    ["/dashboard/admin/users", "Manage Users", Users],
    ["/dashboard/admin/items", "Manage Menu Items", UtensilsCrossed],
    ["/dashboard/admin/transactions", "Transactions", Receipt],
  ],
};

export function Sidebar({ user }) {
  const pathname = usePathname();
  const list = [...links[user.role], ["/dashboard/profile", "Profile Settings", UserRound]];
  return (
    <aside className="border-b border-border bg-card lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r">
      <div className="p-4">
        <p className="font-bold">{user.name}</p>
        <p className="text-sm capitalize text-muted">{user.role}</p>
      </div>
      {/* Scrolls sideways on small screens, becomes a column on large screens */}
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col">
        {list.map(([href, label, Icon]) => (
          <Link key={href} href={href}
            className={`flex items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-semibold ${
              pathname === href ? "bg-primary text-white" : "hover:bg-border/60"
            }`}>
            <Icon className="size-4" /> {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
