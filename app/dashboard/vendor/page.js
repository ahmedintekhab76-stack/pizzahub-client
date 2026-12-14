"use client";
import { useApi } from "@/lib/use-api";
import { DataView, PageTitle } from "@/components/states";
import { ChartCard, Stats } from "@/components/dashboard/widgets";

export default function VendorOverview() {
  const state = useApi("/api/vendor/overview");
  return (
    <>
      <PageTitle title="Vendor Overview" />
      <DataView state={state} label="Loading dashboard...">
        {(d) => (
          <div className="space-y-6">
            <Stats items={[
              ["Total menu items", d.totalItems], ["Active menu items", d.activeItems],
              ["Pending orders", d.pendingOrders], ["Accepted orders", d.acceptedOrders],
              ["Current plan", d.plan],
            ]} />
            <div className="grid gap-4 xl:grid-cols-2">
              <ChartCard title="Orders by status" data={d.orderStats} />
              <ChartCard title="Items by status" data={d.itemStats} type="pie" />
            </div>
          </div>
        )}
      </DataView>
    </>
  );
}
