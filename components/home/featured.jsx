"use client";
import { useApi } from "@/lib/use-api";
import { EmptyState, ErrorState, ItemGridSkeleton } from "@/components/states";
import { ItemCard, gridClass } from "@/components/menu/item-card";
import { Reveal, SectionHeading, Stagger, StaggerItem } from "./reveal";

export function Featured() {
  // Premium restaurants come first
  const state = useApi("/api/menu?sort=featured&limit=6", { auth: false });
  return (
    <Reveal className="mx-auto max-w-7xl px-4 py-16">
      <SectionHeading
        eyebrow="Fresh from the oven"
        title="Featured Menu Items"
        text="Premium restaurants appear first."
        href="/menu"
        linkLabel="See full menu"
      />
      {state.error ? (
        <ErrorState message={state.error} retry={state.reload} />
      ) : !state.data ? (
        <ItemGridSkeleton />
      ) : state.data.items.length === 0 ? (
        <EmptyState title="No items yet">Approved menu items will show up here.</EmptyState>
      ) : (
        <Stagger className={gridClass}>
          {state.data.items.map((item) => (
            <StaggerItem key={item._id} className="h-full">
              <ItemCard item={item} />
            </StaggerItem>
          ))}
        </Stagger>
      )}
    </Reveal>
  );
}
