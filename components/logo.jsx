import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight">
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
        <path d="M16 3 4 27c8-5 16-5 24 0z" fill="#f0a030" />
        <path d="M16 3 4 27c8-5 16-5 24 0z" fill="none" stroke="#c8321c" strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="14" cy="15" r="2.4" fill="#c8321c" />
        <circle cx="19" cy="20" r="2.4" fill="#c8321c" />
      </svg>
      <span>
        Pizza<span className="text-primary">Hub</span>
      </span>
    </Link>
  );
}
