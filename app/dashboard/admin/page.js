"use client";
import { useApi } from "@/lib/use-api";
import { DataView, PageTitle } from "@/components/states";
import { ChartCard, Stats } from "@/components/dashboard/widgets";

export default function AdminOverview() {
  const state = useApi("/api/admin/overview");
  return (
    <>
      <PageTitle title="Admin Overview" />
      <DataView state={state} label="Loading dashboard...">
        {(d) => (
          <div className="space-y-6">
            <Stats items={[
              ["Registered users", d.totalUsers], ["Vendors", d.vendors], ["Customers", d.customers],
              ["Menu items", d.totalItems], ["Pending items", d.pendingItems], ["Transactions", d.totalTransactions],
            ]} />
            <div className="grid gap-4 xl:grid-cols-2">
              <ChartCard title="Users by role" data={d.roleStats} type="pie" />
              <ChartCard title="Menu items by status" data={d.itemStats} />
            </div>
          </div>
        )}
      </DataView>
    </>
  );
}
