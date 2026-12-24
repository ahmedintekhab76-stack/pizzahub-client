"use client";
import Link from "next/link";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useApi } from "@/lib/use-api";
import { money } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/dashboard/table";
import { DataView, EmptyState, PageTitle } from "@/components/states";

export default function MyItems() {
  const state = useApi("/api/vendor/items");

  async function run(path, options, message) {
    try {
      await api(path, options);
      toast.success(message);
      state.reload();
    } catch (e) {
      toast.error(e.message);
    }
  }

  return (
    <>
      <PageTitle title="My Menu Items">Items appear to customers only after admin approval.</PageTitle>
      <Button asChild fx="wiggle" className="mb-4"><Link href="/dashboard/vendor/items/new">Add Menu Item</Link></Button>
      <DataView state={state}>
        {(items) => items.length === 0 ? <EmptyState title="No items yet" /> : (
          <DataTable columns={["Item", "Price", "Status", "Actions"]}>
            {items.map((item) => (
              <tr key={item._id}>
                <td>
                  <div className="flex items-center gap-3">
                    <img src={item.images[0]} alt="" className="size-12 rounded-lg object-cover" />
                    <div><p className="font-bold">{item.itemName}</p><p className="text-muted">{item.category}</p></div>
                  </div>
                </td>
                <td>{money(item.price)}</td>
                <td><Badge variant={item.status} /></td>
                <td>
                  <div className="flex flex-wrap gap-2">
                    <Button asChild size="sm" variant="outline"><Link href={`/menu/${item._id}`}>View</Link></Button>
                    <Button asChild size="sm" variant="outline"><Link href={`/dashboard/vendor/items/${item._id}`}>Edit</Link></Button>
                    {["approved", "inactive"].includes(item.status) && (
                      <Button size="sm" variant="outline" onClick={() => run(
                        `/api/vendor/items/${item._id}/availability`,
                        { method: "PATCH", body: { available: item.status === "inactive" } },
                        "Availability updated"
                      )}>
                        {item.status === "inactive" ? "Activate" : "Deactivate"}
                      </Button>
                    )}
                    <Button size="sm" fx="shake" onClick={() => window.confirm(`Delete ${item.itemName}?`) &&
                      run(`/api/vendor/items/${item._id}`, { method: "DELETE" }, "Item deleted")}>
                      Delete
                    </Button>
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
