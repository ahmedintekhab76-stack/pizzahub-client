"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useApi } from "@/lib/use-api";
import { formatDate, money } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DataView, PageTitle } from "@/components/states";

export default function Subscription() {
  const state = useApi("/api/vendor/subscription");
  const [busy, setBusy] = useState(false);

  async function upgrade() {
    setBusy(true);
    try {
      const { url } = await api("/api/payments/checkout", { method: "POST" });
      window.location.assign(url); // go to Stripe Checkout
    } catch (e) {
      toast.error(e.message);
      setBusy(false);
    }
  }

  async function cancel() {
    if (!window.confirm("Stop auto-renewal?")) return;
    try {
      const { message } = await api("/api/payments/cancel", { method: "POST" });
      toast.success(message);
      state.reload();
    } catch (e) {
      toast.error(e.message);
    }
  }

  return (
    <>
      <PageTitle title="Subscription" />
      <DataView state={state}>
        {(d) => (
          <div className="grid max-w-3xl gap-4 sm:grid-cols-2">
            <Card className="p-6">
              <h3 className="text-2xl font-bold">Free</h3>
              <p className="mt-3 text-sm text-muted">Max 3 active menu items, basic vendor dashboard, order management.</p>
              {d.plan === "free" && <Badge className="mt-4">Current plan</Badge>}
            </Card>
            <Card className="border-2 border-accent p-6">
              <h3 className="text-2xl font-bold">Premium</h3>
              <p className="font-bold text-primary">{money(d.price)} / month</p>
              <p className="mt-3 text-sm text-muted">Unlimited active items, Premium badge, featured placement, all Free features.</p>
              {d.plan === "premium" ? (
                <div className="mt-4 space-y-3">
                  <Badge variant="premium">Current plan</Badge>
                  <p className="text-sm">{d.cancelAtPeriodEnd ? "Ends on" : "Renews on"} {formatDate(d.expiresAt)}</p>
                  {!d.cancelAtPeriodEnd && <Button variant="outline" size="sm" onClick={cancel}>Cancel subscription</Button>}
                </div>
              ) : (
                <Button fx="glow" className="mt-4" onClick={upgrade} disabled={busy}>
                  {busy ? "Opening payment..." : "Upgrade to Premium"}
                </Button>
              )}
            </Card>
          </div>
        )}
      </DataView>
    </>
  );
}
