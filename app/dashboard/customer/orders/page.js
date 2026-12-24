"use client";
import Link from "next/link";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useApi } from "@/lib/use-api";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/dashboard/table";
import { DataView, EmptyState, PageTitle } from "@/components/states";

export default function MyOrders() {
  const state = useApi("/api/orders");

  async function cancel(id) {
    if (!window.confirm("Cancel this order?")) return;
    try {
      await api(`/api/orders/${id}/cancel`, { method: "PATCH" });
      toast.success("Order cancelled");
    } catch (e) {
      toast.error(e.message);
    }
    state.reload();
  }

  return (
    <>
      <PageTitle title="My Orders" />
      <DataView state={state}>
        {(orders) => orders.length === 0 ? (
          <EmptyState title="No orders yet"><Link className="text-primary" href="/menu">Browse the menu</Link></EmptyState>
        ) : (
          <DataTable columns={["Item", "Restaurant", "Delivery", "Requested", "Status", "Actions"]}>
            {orders.map((o) => (
              <tr key={o._id}>
                <td>
                  <div className="flex items-center gap-3">
                    <img src={o.item?.images?.[0] || "/images/margherita.svg"} alt="" className="size-12 rounded-lg object-cover" />
                    <span className="font-bold">{o.item?.itemName || "Deleted item"}</span>
                  </div>
                </td>
                <td>{o.vendor?.businessName || o.vendor?.name}</td>
                <td><p>{formatDate(o.deliveryDate)}</p><p className="text-muted">{o.deliveryAddress}</p></td>
                <td>{formatDate(o.createdAt)}</td>
                <td><Badge variant={o.status} /></td>
                <td>
                  <div className="flex gap-2">
                    <Button asChild size="sm" variant="outline"><Link href={`/dashboard/customer/orders/${o._id}`}>Details</Link></Button>
                    {o.status === "pending" && <Button size="sm" fx="shake" onClick={() => cancel(o._id)}>Cancel</Button>}
                  </div>
                </td>
              </tr>
            ))}
          </DataTable>
        )}
      </DataView>
    </>
  );
}
