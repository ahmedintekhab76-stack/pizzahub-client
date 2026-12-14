import Link from "next/link";
import { FaFacebook, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-muted">Order hot, fresh pizza from local restaurants near you.</p>
        </div>
        <div className="space-y-2 text-sm">
          <h3 className="text-base font-bold">Quick Links</h3>
          <Link className="block hover:text-primary" href="/">Home</Link>
          <Link className="block hover:text-primary" href="/menu">Browse Menu</Link>
          <Link className="block hover:text-primary" href="/dashboard">Dashboard</Link>
        </div>
        <div className="space-y-2 text-sm">
          <h3 className="text-base font-bold">Contact</h3>
          <p>Chattogram, Bangladesh</p>
          <p>ahmedintekhab76@gmail.com</p>
          <p>+880 1861192101</p>
        </div>
        <div>
          <h3 className="text-base font-bold">Follow Us</h3>
          <div className="mt-3 flex gap-4 text-xl">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebook /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X"><FaXTwitter /></a>
          </div>
        </div>
      </div>
      <p className="border-t border-border py-4 text-center text-sm text-muted">
        © {new Date().getFullYear()} PizzaHub. All rights reserved.
      </p>
    </footer>
  );
}
