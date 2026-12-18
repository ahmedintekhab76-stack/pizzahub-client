"use client";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { useApi } from "@/lib/use-api";
import { CATEGORIES } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input, NativeSelect } from "@/components/ui/form";
import { EmptyState, ErrorState, ItemGridSkeleton, PageTitle } from "@/components/states";
import { ItemCard, gridClass } from "./item-card";

const SORTS = [
  ["price_asc", "Price: low to high"],
  ["price_desc", "Price: high to low"],
  ["newest", "Newest"],
];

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

  function clearAll() {
    setSearch("");
    router.replace(pathname, { scroll: false });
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
  const category = params.get("category") || "";

  // Chips that show which filters are active
  const active = [
    params.get("search") && ["search", `"${params.get("search")}"`],
    params.get("location") && ["location", params.get("location")],
    params.get("sort") && ["sort", SORTS.find(([v]) => v === params.get("sort"))?.[1]],
    params.get("minPrice") && ["minPrice", `From $${params.get("minPrice")}`],
    params.get("maxPrice") && ["maxPrice", `Up to $${params.get("maxPrice")}`],
  ].filter(Boolean);

  const price = (name, label) => (
    <Input
      key={params.get(name) || "empty"}
      type="number" min="0" placeholder={label} aria-label={label}
      defaultValue={params.get(name) || ""}
      onBlur={(e) => setParam(name, e.target.value)}
      onKeyDown={(e) => e.key === "Enter" && setParam(name, e.currentTarget.value)}
    />
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <PageTitle title="Browse Menu">Pizzas, sides and drinks from local restaurants.</PageTitle>

      {/* Category pills stay visible while you scroll */}
      <div className="sticky top-16 z-30 -mx-4 border-b border-border bg-bg/85 px-4 py-3 backdrop-blur-xl">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {["", ...CATEGORIES].map((name) => (
            <button
              key={name || "all"}
              type="button"
              aria-pressed={category === name}
              onClick={() => setParam("category", name)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                category === name ? "border-transparent bg-ember text-white" : "border-border bg-card hover:border-primary"
              }`}
            >
              {name || "All"}
            </button>
          ))}
        </div>
      </div>

      <div className="my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative sm:col-span-2">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <Input className="pl-10" placeholder="Search name, description, restaurant" aria-label="Search"
            value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <NativeSelect aria-label="Location" value={params.get("location") || ""} onChange={(e) => setParam("location", e.target.value)}>
          <option value="">All locations</option>
          {(locations.data || []).map((l) => <option key={l} value={l}>{l}</option>)}
        </NativeSelect>
        <NativeSelect aria-label="Sort" value={params.get("sort") || ""} onChange={(e) => setParam("sort", e.target.value)}>
          <option value="">Featured first</option>
          {SORTS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </NativeSelect>
        <div className="grid grid-cols-2 gap-2 sm:col-span-2 lg:col-span-2">{price("minPrice", "Min $")}{price("maxPrice", "Max $")}</div>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
        <span className="font-semibold text-muted">{state.data ? `${state.data.total} items` : "Loading..."}</span>
        {active.map(([name, label]) => (
          <button key={name} type="button" onClick={() => { if (name === "search") setSearch(""); setParam(name, ""); }}
            className="flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1 font-semibold hover:border-primary">
            {label} <X className="size-3.5" />
          </button>
        ))}
        {(active.length > 0 || category) && (
          <button type="button" onClick={clearAll} className="font-bold text-primary">Clear all</button>
        )}
      </div>

      {state.error ? (
        <ErrorState message={state.error} retry={state.reload} />
      ) : !state.data ? (
        <ItemGridSkeleton />
      ) : state.data.items.length === 0 ? (
        <EmptyState title="No items found">
          Try a different search or filter.
          <div><Button className="mt-4" onClick={clearAll}>Clear all filters</Button></div>
        </EmptyState>
      ) : (
        <div className={state.loading ? "opacity-60 transition-opacity" : "transition-opacity"}>
          <div className={gridClass}>
            {state.data.items.map((item) => <ItemCard key={item._id} item={item} />)}
          </div>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setParam("page", String(page - 1))}>Previous</Button>
            <span className="text-sm text-muted">Page {state.data.page} of {state.data.pages}</span>
            <Button variant="outline" size="sm" disabled={page >= state.data.pages} onClick={() => setParam("page", String(page + 1))}>Next</Button>
          </div>
        </div>
      )}
    </div>
  );
}
