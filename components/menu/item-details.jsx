"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, MapPin, Star, Store } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useApi } from "@/lib/use-api";
import { money } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input, Textarea } from "@/components/ui/form";
import { Photo } from "@/components/photo";
import { DataView } from "@/components/states";
import { ItemCard } from "./item-card";

export function ItemDetails({ id, user }) {
  const state = useApi(`/api/menu/${id}`);
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 pb-28 md:pb-10">
      <DataView state={state} label="Loading item...">{(item) => <Details item={item} user={user} />}</DataView>
    </div>
  );
}

function Details({ item, user }) {
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const formRef = useRef(null);

  // The server checks these rules again; this is only for a clear message
  const isCustomer = user.role === "customer";
  const canOrder = isCustomer && item.status === "approved";

  function openForm() {
    setOpen(true);
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
  }

  return (
    <>
      <Link href="/menu" className="mb-6 inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-primary">
        <ArrowLeft className="size-4" /> Back to menu
      </Link>

      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-3xl border border-border">
            <Photo src={item.images[selected]} alt={item.itemName} className="photo-warm aspect-[4/3] w-full object-cover" />
          </div>
          {item.images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {item.images.map((src, i) => (
                <button key={src + i} onClick={() => setSelected(i)} aria-label={`Image ${i + 1}`}
                  className={`overflow-hidden rounded-xl border-2 ${i === selected ? "border-primary" : "border-transparent"}`}>
                  <Photo src={src} className="aspect-square w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-5">
          <span className="inline-block rounded-full border border-border bg-card px-3 py-1 text-xs font-bold">{item.category}</span>
          <h1 className="text-4xl font-extrabold sm:text-5xl">{item.itemName}</h1>
          <p className="font-display text-3xl font-bold text-ember">{money(item.price)}</p>
          <p className="text-muted">{item.description}</p>

          <div className="grid gap-3 sm:grid-cols-2">
            <Card className="flex items-center gap-3 p-4 text-sm">
              <MapPin className="size-5 shrink-0 text-primary" /> {item.location}
            </Card>
            <Card className="flex items-center gap-3 p-4 text-sm">
              <Store className="size-5 shrink-0 text-primary" />
              <span>
                {item.vendor.businessName || item.vendor.name}
                {item.premium && <Star className="ml-1.5 inline size-3.5 fill-accent text-accent" aria-label="Premium" />}
              </span>
            </Card>
          </div>

          <div ref={formRef}>
            {!isCustomer ? (
              <p className="rounded-xl bg-border/50 p-3 text-sm">Only customer accounts can place orders.</p>
            ) : item.status !== "approved" ? (
              <p className="rounded-xl bg-border/50 p-3 text-sm">This item cannot be ordered right now.</p>
            ) : open ? (
              <OrderForm item={item} user={user} />
            ) : (
              <Button fx="key" onClick={openForm}>Order this item</Button>
            )}
          </div>
        </div>
      </div>

      <Related item={item} />

      {/* On phones the order button stays at the bottom of the screen */}
      {canOrder && !open && (
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-border bg-bg/90 p-3 backdrop-blur-xl md:hidden">
          <div>
            <p className="line-clamp-1 text-sm font-bold">{item.itemName}</p>
            <p className="font-display font-bold text-primary">{money(item.price)}</p>
          </div>
          <Button fx="key" onClick={openForm}>Order</Button>
        </div>
      )}
    </>
  );
}

// Today's date in Bangladesh, plus a number of days
function dateAfter(days) {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date());
  const date = new Date(`${today}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function OrderForm({ item, user }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [date, setDate] = useState(dateAfter(1));
  const chips = [["Today", 0], ["Tomorrow", 1], ["In 2 days", 2], ["In 3 days", 3]];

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

  return (
    <Card className="p-5">
      <form onSubmit={submit} className="space-y-4">
        <div>
          <p className="mb-2 text-sm font-semibold">Delivery Date</p>
          <div className="mb-2 flex flex-wrap gap-2">
            {chips.map(([label, days]) => (
              <button key={label} type="button" onClick={() => setDate(dateAfter(days))}
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                  date === dateAfter(days) ? "border-transparent bg-ember text-white" : "border-border hover:border-primary"
                }`}>
                {label}
              </button>
            ))}
          </div>
          <Input type="date" name="deliveryDate" aria-label="Delivery Date" min={dateAfter(0)} value={date} onChange={(e) => setDate(e.target.value)} required />
        </div>
        <Field label="Delivery Address"><Input name="deliveryAddress" defaultValue={user.address || ""} maxLength={300} required /></Field>
        <Field label="Additional Message / Special Instructions"><Textarea name="message" maxLength={500} /></Field>
        <Button fx="key" disabled={busy} className="w-full sm:w-auto">{busy ? "Processing order..." : "Place Order"}</Button>
      </form>
    </Card>
  );
}

// More items from the same category, so visitors keep browsing
function Related({ item }) {
  const state = useApi(`/api/menu?category=${encodeURIComponent(item.category)}&limit=5`, { auth: false });
  const list = (state.data?.items || []).filter((i) => i._id !== item._id).slice(0, 4);
  if (!list.length) return null;
  return (
    <section className="mt-16">
      <h2 className="mb-6 text-2xl font-extrabold sm:text-3xl">You might also like</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((i) => <ItemCard key={i._id} item={i} />)}
      </div>
    </section>
  );
}
