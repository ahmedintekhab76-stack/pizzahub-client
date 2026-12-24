"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useApi } from "@/lib/use-api";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, NativeSelect } from "@/components/ui/form";
import { DataTable } from "@/components/dashboard/table";
import { DataView, EmptyState, PageTitle } from "@/components/states";

export default function ManageUsers() {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [details, setDetails] = useState(null);
  const state = useApi(`/api/admin/users?${new URLSearchParams({ search, role })}`);

  async function toggleBlock(user) {
    try {
      await api(`/api/admin/users/${user._id}/block`, { method: "PATCH", body: { isBlocked: !user.isBlocked } });
      toast.success(user.isBlocked ? "User unblocked" : "User blocked");
      state.reload();
    } catch (e) {
      toast.error(e.message);
    }
  }

  return (
    <>
      <PageTitle title="Manage Users" />
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <Input placeholder="Search by name or email" aria-label="Search users" value={search} onChange={(e) => setSearch(e.target.value)} />
        <NativeSelect className="sm:w-48" aria-label="Filter by role" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="">All roles</option>
          <option value="customer">Customer</option>
          <option value="vendor">Vendor</option>
          <option value="admin">Admin</option>
        </NativeSelect>
      </div>
      {details && (
        <Card className="mb-4 space-y-1 p-5 text-sm">
          <p className="text-lg font-bold">{details.name}</p>
          <p>Email: {details.email}</p>
          <p>Role: {details.role}</p>
          {details.businessName && <p>Restaurant: {details.businessName}</p>}
          <p>Phone: {details.phone || "-"}</p>
          <p>Plan: {details.subscriptionPlan || "free"}</p>
          <p>Joined: {formatDate(details.createdAt)}</p>
          <Button size="sm" variant="outline" onClick={() => setDetails(null)}>Close</Button>
        </Card>
      )}
      <DataView state={state}>
        {(users) => users.length === 0 ? <EmptyState title="No users found" /> : (
          <DataTable columns={["Name", "Email", "Role", "State", "Actions"]}>
            {users.map((u) => (
              <tr key={u._id}>
                <td className="font-bold">{u.name}</td>
                <td>{u.email}</td>
                <td><Badge variant={u.role} /></td>
                <td>{u.isBlocked ? <Badge variant="failed">Blocked</Badge> : <Badge variant="approved">Active</Badge>}</td>
                <td>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => setDetails(u)}>Details</Button>
                    {u.role !== "admin" && <Button size="sm" fx="shake" onClick={() => toggleBlock(u)}>{u.isBlocked ? "Unblock" : "Block"}</Button>}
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
