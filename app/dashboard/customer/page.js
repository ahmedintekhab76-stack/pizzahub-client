"use client";
import { useApi } from "@/lib/use-api";
import { DataView, PageTitle } from "@/components/states";
import { ChartCard, Stats } from "@/components/dashboard/widgets";

export default function CustomerOverview() {
  const state = useApi("/api/orders/overview");
  return (
    <>
      <PageTitle title="Customer Overview" />
      <DataView state={state} label="Loading dashboard...">
        {(d) => (
          <div className="space-y-6">
            <Stats items={[["Total orders", d.total], ["Pending", d.pending], ["Accepted", d.accepted], ["Rejected", d.rejected]]} />
            <ChartCard title="Your orders by status" data={d.orderStats} />
          </div>
        )}
      </DataView>
    </>
  );
}
