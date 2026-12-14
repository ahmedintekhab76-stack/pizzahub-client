"use client";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { useApi } from "@/lib/use-api";
import { formatDate, money } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DataView, PageTitle } from "@/components/states";

// Order status timeline
function Timeline({ order }) {
  const last = order.status === "pending" ? "accepted" : order.status;
  const steps = [
    { label: "Order placed", done: true, date: order.createdAt },
    { label: "Waiting for restaurant", done: true, date: order.createdAt },
    { label: `Order ${last}`, done: order.status !== "pending", date: order.updatedAt },
  ];
  return (
    <ol className="space-y-6 border-l-2 border-border pl-6">
      {steps.map((step) => (
        <li key={step.label} className="relative">
          <span className={`absolute -left-[33px] top-1 size-4 rounded-full ${step.done ? "bg-primary" : "bg-border"}`} />
          <p className={`font-bold capitalize ${step.done ? "" : "text-muted"}`}>{step.label}</p>
          {step.done && <p className="text-sm text-muted">{formatDate(step.date)}</p>}
        </li>
      ))}
    </ol>
  );
}

export default function OrderDetails() {
  const { id } = useParams();
  const state = useApi(`/api/orders/${id}`);
  return (
    <>
      <PageTitle title="Order Details" />
      <DataView state={state}>
        {(o) => (
          <div className="grid max-w-4xl gap-4 md:grid-cols-2">
            <Card className="space-y-2 p-6 text-sm">
              <h3 className="text-xl font-bold">{o.item?.itemName || "Deleted item"}</h3>
              <p>{o.vendor?.businessName || o.vendor?.name}</p>
              <p className="font-bold text-primary">{money(o.item?.price)}</p>
              <p>Delivery date: {formatDate(o.deliveryDate)}</p>
              <p>Address: {o.deliveryAddress}</p>
              <p>Message: {o.message || "-"}</p>
              <Badge variant={o.status} />
              {["pending", "accepted"].includes(o.status) && (
                // Only a button: customer payment does not use Stripe
                <Button className="mt-3 flex" onClick={() => toast.info("Please pay the restaurant on delivery.")}>
                  Pay Now
                </Button>
              )}
            </Card>
            <Card className="p-6">
              <h3 className="mb-5 text-xl font-bold">Status Timeline</h3>
              <Timeline order={o} />
            </Card>
          </div>
        )}
      </DataView>
    </>
  );
}
