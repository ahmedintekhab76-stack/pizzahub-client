"use client";
import { useApi } from "@/lib/use-api";
import { formatDate, money } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/dashboard/table";
import { DataView, EmptyState, PageTitle } from "@/components/states";

// Read only: payment records cannot be edited
export default function Transactions() {
  const state = useApi("/api/admin/transactions");
  return (
    <>
      <PageTitle title="Transactions" />
      <DataView state={state}>
        {(list) => list.length === 0 ? <EmptyState title="No transactions yet" /> : (
          <DataTable columns={["Vendor", "Plan", "Amount", "Status", "Date"]}>
            {list.map((t) => (
              <tr key={t._id}>
                <td><p className="font-bold">{t.vendor?.businessName || t.vendor?.name}</p><p className="text-muted">{t.vendor?.email}</p></td>
                <td className="capitalize">{t.plan}</td>
                <td>{money(t.amount)}</td>
                <td><Badge variant={t.status} /></td>
                <td>{formatDate(t.createdAt)}</td>
              </tr>
            ))}
          </DataTable>
        )}
      </DataView>
    </>
  );
}
