"use client";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useApi } from "@/lib/use-api";
import { money } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, NativeSelect } from "@/components/ui/form";
import { DataTable } from "@/components/dashboard/table";
import { DataView, EmptyState, PageTitle } from "@/components/states";

export default function ManageItems() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const state = useApi(`/api/admin/items?${new URLSearchParams({ search, status })}`);

  async function run(id, options, message) {
    try {
      await api(`/api/admin/items/${id}`, options);
      toast.success(message);
      state.reload();
    } catch (e) {
      toast.error(e.message);
    }
  }
  const setItemStatus = (id, value) => run(id, { method: "PATCH", body: { status: value } }, `Item ${value}`);

  return (
    <>
      <PageTitle title="Manage Menu Items" />
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <Input placeholder="Search by item name" aria-label="Search items" value={search} onChange={(e) => setSearch(e.target.value)} />
        <NativeSelect className="sm:w-48" aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="inactive">Inactive</option>
        </NativeSelect>
      </div>
      <DataView state={state}>
        {(items) => items.length === 0 ? <EmptyState title="No items found" /> : (
          <DataTable columns={["Item", "Restaurant", "Price", "Status", "Actions"]}>
            {items.map((item) => (
              <tr key={item._id}>
                <td>
                  <div className="flex items-center gap-3">
                    <img src={item.images[0]} alt="" className="size-12 rounded-lg object-cover" />
                    <Link href={`/menu/${item._id}`} className="font-bold hover:text-primary">{item.itemName}</Link>
                  </div>
                </td>
                <td>{item.vendor?.businessName || item.vendor?.name}</td>
                <td>{money(item.price)}</td>
                <td><Badge variant={item.status} /></td>
                <td>
                  <div className="flex flex-wrap gap-2">
                    {item.status !== "approved" && <Button size="sm" onClick={() => setItemStatus(item._id, "approved")}>Approve</Button>}
                    {item.status === "pending" && <Button size="sm" variant="outline" onClick={() => setItemStatus(item._id, "rejected")}>Reject</Button>}
                    {item.status === "approved" && <Button size="sm" variant="outline" onClick={() => setItemStatus(item._id, "inactive")}>Deactivate</Button>}
                    <Button size="sm" variant="ghost" fx="shake" onClick={() => window.confirm(`Delete ${item.itemName}?`) && run(item._id, { method: "DELETE" }, "Item deleted")}>Delete</Button>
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
