import Link from "next/link";
import { requireRole } from "@/lib/guard";
import { Button } from "@/components/ui/button";

export default async function PaymentCancel() {
  await requireRole("vendor");
  return (
    <div className="px-4 py-24 text-center">
      <h1 className="text-3xl font-extrabold">Payment Cancelled</h1>
      <p className="mt-3 text-muted">No money was taken. You can try again any time.</p>
      <Button asChild className="mt-6"><Link href="/dashboard/vendor/subscription">Back to Subscription</Link></Button>
    </div>
  );
}
