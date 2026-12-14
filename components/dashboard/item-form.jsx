"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { CATEGORIES } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input, NativeSelect, Textarea } from "@/components/ui/form";
import { ImageUpload } from "@/components/image-upload";

// Used for both "Add" (no item) and "Edit" (with item)
export function ItemForm({ item }) {
  const router = useRouter();
  const [images, setImages] = useState(item?.images || []);
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (!images.length) return toast.error("Please upload an item image");
    setBusy(true);
    const body = { ...Object.fromEntries(new FormData(event.currentTarget)), images };
    try {
      await api(item ? `/api/vendor/items/${item._id}` : "/api/vendor/items", {
        method: item ? "PUT" : "POST",
        body,
      });
      toast.success("Saved. Waiting for admin approval.");
      router.push("/dashboard/vendor/items");
    } catch (e) {
      toast.error(e.message);
      setBusy(false);
    }
  }

  return (
    <Card className="max-w-2xl p-6">
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        <Field label="Item Name" className="sm:col-span-2">
          <Input name="itemName" defaultValue={item?.itemName} required maxLength={80} />
        </Field>
        <Field label="Category">
          <NativeSelect name="category" defaultValue={item?.category || CATEGORIES[0]}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </NativeSelect>
        </Field>
        <Field label="Price (USD)">
          <Input name="price" type="number" step="0.01" min="0.01" defaultValue={item?.price} required />
        </Field>
        <Field label="Location (area / city)" className="sm:col-span-2">
          <Input name="location" defaultValue={item?.location} required maxLength={80} />
        </Field>
        <Field label="Description" className="sm:col-span-2">
          <Textarea name="description" defaultValue={item?.description} required maxLength={1000} />
        </Field>
        <div className="space-y-2 sm:col-span-2">
          <p className="text-sm font-semibold">Item Images (at least 1, up to 4)</p>
          <div className="flex flex-wrap gap-3">
            {images.map((src, i) => (
              <div key={src + i} className="text-center">
                <img src={src} alt="" className="size-24 rounded-xl object-cover" />
                <button type="button" className="text-xs text-primary" onClick={() => setImages(images.filter((_, n) => n !== i))}>
                  Remove
                </button>
              </div>
            ))}
          </div>
          <ImageUpload disabled={images.length >= 4} onUploaded={(url) => setImages((old) => [...old, url])} />
        </div>
        <Button disabled={busy} className="sm:col-span-2">{busy ? "Saving..." : item ? "Update Item" : "Add Item"}</Button>
      </form>
    </Card>
  );
}
