"use client";
import { useApi } from "@/lib/use-api";
import { DataView, EmptyState } from "@/components/states";
import { ItemCard, gridClass } from "@/components/menu/item-card";
import { Reveal, SectionHeading } from "./reveal";

export function Featured() {
  // Premium restaurants come first
  const state = useApi("/api/menu?sort=featured&limit=6", { auth: false });
  return (
    <Reveal className="mx-auto max-w-7xl px-4 py-16">
      <SectionHeading title="Featured Menu Items" text="Fresh picks from our restaurants" />
      <DataView state={state} label="Loading menu items...">
        {(data) =>
          data.items.length ? (
            <div className={gridClass}>
              {data.items.map((item) => <ItemCard key={item._id} item={item} />)}
            </div>
          ) : (
            <EmptyState title="No items yet">Approved menu items will show up here.</EmptyState>
          )
        }
      </DataView>
    </Reveal>
  );
}
