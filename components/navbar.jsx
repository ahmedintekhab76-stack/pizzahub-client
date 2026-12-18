"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, UserRound, X } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Logo } from "./logo";
import { Magnetic } from "./magnetic";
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
  const [hover, setHover] = useState(null);
  const pathname = usePathname();
  const router = useRouter();
  const user = session?.user;

  // The thin bar under the navbar shows how far down the page you are
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const links = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Browse Menu" },
    ...(user ? roleLinks[user.role] || [] : []),
  ];
  const current = links.find((l) => (l.href === "/" ? pathname === "/" : pathname.startsWith(l.href)))?.href;
  const highlighted = hover ?? current;

  async function logout() {
    await authClient.signOut();
    toast.success("Signed out");
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4">
        <Logo />

        {/* A pill slides to the link you point at */}
        <div className="relative hidden items-center md:flex" onMouseLeave={() => setHover(null)}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onMouseEnter={() => setHover(link.href)}
              className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                highlighted === link.href ? "text-fg" : "text-muted"
              }`}
            >
              {highlighted === link.href && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-border/70"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative">{link.label}</span>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {isPending ? null : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger aria-label="Account menu" className="rounded-full">
                {user.image ? (
                  <img src={user.image} alt="" className="size-10 rounded-full object-cover ring-2 ring-primary/60" />
                ) : (
                  <span className="flex size-10 items-center justify-center rounded-full bg-ember text-white">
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
              <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex"><Link href="/sign-in">Sign In</Link></Button>
              <Magnetic strength={0.25} className="hidden sm:inline-block">
                <Button asChild size="sm"><Link href="/sign-up">Sign Up</Link></Button>
              </Magnetic>
            </>
          )}
          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-3 py-3 text-base font-semibold ${current === link.href ? "bg-border/70 text-primary" : ""}`}
                >
                  {link.label}
                </Link>
              ))}
              {!user && !isPending && (
                <div className="mt-2 grid grid-cols-2 gap-3 sm:hidden">
                  <Button asChild variant="outline" onClick={() => setOpen(false)}><Link href="/sign-in">Sign In</Link></Button>
                  <Button asChild onClick={() => setOpen(false)}><Link href="/sign-up">Sign Up</Link></Button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 bottom-[-1px] h-0.5 origin-left bg-ember" />
    </header>
  );
}
