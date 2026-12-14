"use client";
import Link from "next/link";
import { useEffect } from "react";
import { useApi } from "@/lib/use-api";
import { Button } from "@/components/ui/button";
import { Loader } from "@/components/states";

// Waits until the Stripe webhook has confirmed the payment
export function PaymentStatus({ sessionId }) {
  const { data, error, reload } = useApi(`/api/payments/status/${encodeURIComponent(sessionId || "none")}`);
  const paid = data?.status === "paid";

  useEffect(() => {
    if (paid) return;
    const timer = setInterval(reload, 3000);
    return () => clearInterval(timer);
  }, [paid, reload]);

  return (
    <div className="px-4 py-24 text-center">
      {paid ? (
        <>
          <h1 className="text-3xl font-extrabold text-primary">Payment Successful</h1>
          <p className="mt-3 text-muted">Your Premium plan is now active.</p>
        </>
      ) : (
        <>
          <h1 className="text-3xl font-extrabold">Confirming your payment</h1>
          <p className="mt-3 text-muted">{error || "This usually takes a few seconds."}</p>
          <Loader label="Processing payment..." />
        </>
      )}
      <Button asChild className="mt-6"><Link href="/dashboard/vendor/subscription">Go to Subscription</Link></Button>
    </div>
  );
}
