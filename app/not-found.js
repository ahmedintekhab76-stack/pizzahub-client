import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="px-4 py-24 text-center">
      <p className="font-display text-8xl font-extrabold text-primary">404</p>
      <h1 className="mt-4 text-2xl font-bold">This slice is missing</h1>
      <p className="mt-2 text-muted">The page you are looking for does not exist.</p>
      <Button asChild className="mt-6"><Link href="/">Back to Home</Link></Button>
    </div>
  );
}
