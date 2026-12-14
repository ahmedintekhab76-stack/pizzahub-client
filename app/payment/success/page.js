import { requireRole } from "@/lib/guard";
import { PaymentStatus } from "@/components/payment-status";

export default async function PaymentSuccess({ searchParams }) {
  const { session_id } = await searchParams;
  await requireRole("vendor");
  return <PaymentStatus sessionId={session_id || ""} />;
}
