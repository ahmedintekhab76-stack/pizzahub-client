"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Store } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useApi } from "@/lib/use-api";
import { money } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Field, Input, Textarea } from "@/components/ui/form";
import { DataView } from "@/components/states";

export function ItemDetails({ id, user }) {
  const state = useApi(`/api/menu/${id}`);
  const [selected, setSelected] = useState(0);
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <DataView state={state} label="Loading item...">
        {(item) => (
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <img src={item.images[selected]} alt={item.itemName} className="aspect-[4/3] w-full rounded-2xl object-cover" />
              <div className="mt-3 grid grid-cols-4 gap-3">
                {item.images.map((src, i) => (
                  <button key={src + i} onClick={() => setSelected(i)} aria-label={`Image ${i + 1}`}
                    className={`overflow-hidden rounded-xl border-2 ${i === selected ? "border-primary" : "border-transparent"}`}>
                    <img src={src} alt="" className="aspect-square w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <Badge>{item.category}</Badge>
              <h1 className="text-4xl font-extrabold">{item.itemName}</h1>
              <p className="text-2xl font-bold text-primary">{money(item.price)}</p>
              <p className="text-muted">{item.description}</p>
              <p className="flex items-center gap-2 text-sm"><MapPin className="size-4" /> {item.location}</p>
              <p className="flex items-center gap-2 text-sm">
                <Store className="size-4" /> {item.vendor.businessName || item.vendor.name}
                {item.premium && <Badge variant="premium">Premium</Badge>}
              </p>
              <OrderSection item={item} user={user} />
            </div>
          </div>
        )}
      </DataView>
    </div>
  );
}

function OrderSection({ item, user }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  // The server checks these rules again; this is only for a clear message
  if (user.role !== "customer") {
    return <p className="rounded-xl bg-border/50 p-3 text-sm">Only customer accounts can place orders.</p>;
  }
  if (item.status !== "approved") {
    return <p className="rounded-xl bg-border/50 p-3 text-sm">This item cannot be ordered right now.</p>;
  }
  if (!open) return <Button onClick={() => setOpen(true)}>Order</Button>;

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    const form = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const order = await api("/api/orders", { method: "POST", body: { ...form, itemId: item._id } });
      toast.success("Order placed!");
      router.push(`/dashboard/customer/orders/${order._id}`);
    } catch (e) {
      toast.error(e.message);
      setBusy(false);
    }
  }

  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date());

  return (
    <Card className="p-5">
      <form onSubmit={submit} className="space-y-4">
        <Field label="Delivery Date"><Input type="date" name="deliveryDate" min={today} required /></Field>
        <Field label="Delivery Address"><Input name="deliveryAddress" defaultValue={user.address || ""} maxLength={300} required /></Field>
        <Field label="Additional Message / Special Instructions"><Textarea name="message" maxLength={500} /></Field>
        <Button disabled={busy}>{busy ? "Processing order..." : "Place Order"}</Button>
      </form>
    </Card>
  );
}
