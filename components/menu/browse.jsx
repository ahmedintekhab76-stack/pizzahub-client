"use client";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useApi } from "@/lib/use-api";
import { CATEGORIES } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input, NativeSelect } from "@/components/ui/form";
import { DataView, EmptyState, PageTitle } from "@/components/states";
import { ItemCard, gridClass } from "./item-card";

export function BrowseMenu() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [search, setSearch] = useState(params.get("search") || "");

  // Filters live in the URL, so a reload keeps them
  function setParam(name, value) {
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(name, value);
    else next.delete(name);
    if (name !== "page") next.delete("page");
    router.replace(`${pathname}?${next}`, { scroll: false });
  }

  // Wait until typing stops before searching
  useEffect(() => {
    if (search === (params.get("search") || "")) return;
    const timer = setTimeout(() => setParam("search", search), 400);
    return () => clearTimeout(timer);
  }, [search]);

  const state = useApi(`/api/menu?${params.toString()}`, { auth: false });
  const locations = useApi("/api/menu/locations", { auth: false });
  const page = Number(params.get("page")) || 1;

  const select = (name, label, options) => (
    <NativeSelect aria-label={label} value={params.get(name) || ""} onChange={(e) => setParam(name, e.target.value)}>
      <option value="">{label}</option>
      {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
    </NativeSelect>
  );
  const price = (name, label) => (
    <Input
      type="number" min="0" placeholder={label} aria-label={label}
      defaultValue={params.get(name) || ""}
      onBlur={(e) => setParam(name, e.target.value)}
      onKeyDown={(e) => e.key === "Enter" && setParam(name, e.currentTarget.value)}
    />
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <PageTitle title="Browse Menu">Pizzas, sides and drinks from local restaurants.</PageTitle>

      <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <Input className="lg:col-span-2" placeholder="Search name, description, restaurant" aria-label="Search"
          value={search} onChange={(e) => setSearch(e.target.value)} />
        {select("category", "All categories", CATEGORIES.map((c) => [c, c]))}
        {select("location", "All locations", (locations.data || []).map((l) => [l, l]))}
        {select("sort", "Featured first", [["price_asc", "Price: low to high"], ["price_desc", "Price: high to low"], ["newest", "Newest"]])}
        <div className="grid grid-cols-2 gap-2">{price("minPrice", "Min $")}{price("maxPrice", "Max $")}</div>
      </div>

      <DataView state={state} label="Loading menu items...">
        {(data) =>
          data.items.length === 0 ? (
            <EmptyState title="No items found">Try a different search or filter.</EmptyState>
          ) : (
            <>
              <div className={gridClass}>
                {data.items.map((item) => <ItemCard key={item._id} item={item} />)}
              </div>
              <div className="mt-10 flex items-center justify-center gap-4">
                <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setParam("page", String(page - 1))}>Previous</Button>
                <span className="text-sm text-muted">Page {data.page} of {data.pages}</span>
                <Button variant="outline" size="sm" disabled={page >= data.pages} onClick={() => setParam("page", String(page + 1))}>Next</Button>
              </div>
            </>
          )
        }
      </DataView>
    </div>
  );
}
