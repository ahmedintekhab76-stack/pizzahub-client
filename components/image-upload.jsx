"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { Input } from "@/components/ui/form";

const toDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read the file"));
    reader.readAsDataURL(file);
  });

// Uploads the chosen file to ImgBB (through our server) and returns its URL
export function ImageUpload({ onUploaded, disabled }) {
  const [busy, setBusy] = useState(false);

  async function choose(event) {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) return toast.error("Image must be smaller than 3 MB");
    setBusy(true);
    try {
      const { url } = await api("/api/upload", { method: "POST", body: { image: await toDataUrl(file) } });
      onUploaded(url);
      toast.success("Image uploaded");
    } catch (e) {
      toast.error(e.message);
    } finally {
      setBusy(false);
      input.value = "";
    }
  }

  return (
    <>
      <Input type="file" accept="image/png,image/jpeg,image/webp" onChange={choose} disabled={busy || disabled} />
      {busy && <span className="text-xs text-muted">Uploading...</span>}
    </>
  );
}
