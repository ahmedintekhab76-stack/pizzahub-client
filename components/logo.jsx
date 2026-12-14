import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="font-display text-2xl font-extrabold tracking-tight">
      Pizza<span className="text-primary">Hub</span>
    </Link>
  );
}
