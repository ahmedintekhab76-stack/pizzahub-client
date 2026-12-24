"use client";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useApi } from "@/lib/use-api";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/dashboard/table";
import { DataView, EmptyState, PageTitle } from "@/components/states";

export default function CustomerOrders() {
  const state = useApi("/api/vendor/orders");

  async function decide(id, status) {
    try {
      await api(`/api/vendor/orders/${id}`, { method: "PATCH", body: { status } });
      toast.success(`Order ${status}`);
    } catch (e) {
      toast.error(e.message);
    }
    state.reload();
  }

  return (
    <>
      <PageTitle title="Customer Orders" />
      <DataView state={state}>
        {(orders) => orders.length === 0 ? <EmptyState title="No orders yet" /> : (
          <DataTable columns={["Customer", "Item", "Delivery", "Message", "Status", "Actions"]}>
            {orders.map((o) => (
              <tr key={o._id}>
                <td><p className="font-bold">{o.customer?.name}</p><p className="text-muted">{o.customer?.email}</p></td>
                <td>{o.item?.itemName || "Deleted item"}</td>
                <td><p>{formatDate(o.deliveryDate)}</p><p className="text-muted">{o.deliveryAddress}</p></td>
                <td>{o.message || "-"}</td>
                <td><Badge variant={o.status} /></td>
                <td>
                  {o.status === "pending" && (
                    <div className="flex gap-2">
                      <Button size="sm" fx="jelly" onClick={() => decide(o._id, "accepted")}>Accept</Button>
                      <Button size="sm" variant="outline" onClick={() => decide(o._id, "rejected")}>Reject</Button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </DataTable>
        )}
      </DataView>
    </>
  );
}
