"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Menu, UserRound, X } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

// Extra links shown to each role
const roleLinks = {
  customer: [{ href: "/dashboard/customer/orders", label: "My Orders" }],
  vendor: [{ href: "/dashboard/vendor/items", label: "My Menu" }],
  admin: [{ href: "/dashboard/admin/items", label: "Review Items" }],
};

export function Navbar() {
  // useSession updates the navbar immediately after sign in or sign out
  const { data: session, isPending } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const user = session?.user;

  const links = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Browse Menu" },
    ...(user ? roleLinks[user.role] || [] : []),
  ];

  async function logout() {
    await authClient.signOut();
    toast.success("Signed out");
    router.push("/");
    router.refresh();
  }

  const linkList = links.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      onClick={() => setOpen(false)}
      className={`text-sm font-semibold hover:text-primary ${pathname === link.href ? "text-primary" : ""}`}
    >
      {link.label}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4">
        <Logo />
        <div className="hidden items-center gap-8 md:flex">{linkList}</div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {isPending ? null : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger aria-label="Account menu" className="rounded-full">
                {user.image ? (
                  <img src={user.image} alt="" className="size-10 rounded-full object-cover" />
                ) : (
                  <span className="flex size-10 items-center justify-center rounded-full bg-primary text-white">
                    <UserRound className="size-5" />
                  </span>
                )}
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <p className="px-3 py-2 text-sm font-bold">{user.name}</p>
                <DropdownMenuItem asChild><Link href="/dashboard">Dashboard</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/dashboard/profile">Profile Settings</Link></DropdownMenuItem>
                <DropdownMenuItem onSelect={logout}>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm"><Link href="/sign-in">Sign In</Link></Button>
              <Button asChild size="sm"><Link href="/sign-up">Sign Up</Link></Button>
            </>
          )}
          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </nav>
      {open && <div className="flex flex-col gap-4 border-t border-border px-4 py-4 md:hidden">{linkList}</div>}
    </header>
  );
}
