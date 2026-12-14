"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input } from "@/components/ui/form";
import { PageTitle } from "@/components/states";
import { ImageUpload } from "@/components/image-upload";

export function ProfileForm({ user }) {
  const router = useRouter();
  const [image, setImage] = useState(user.image || "");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    const form = Object.fromEntries(new FormData(event.currentTarget));
    // Role and subscription are never sent, and the server refuses them
    const { error } = await authClient.updateUser({ ...form, image: image || null });
    setBusy(false);
    if (error) return toast.error(error.message || "Update failed");
    toast.success("Profile updated");
    router.refresh();
  }

  return (
    <>
      <PageTitle title="Profile Settings">{user.email}</PageTitle>
      <Card className="max-w-xl p-6">
        <form onSubmit={submit} className="space-y-4">
          {image && <img src={image} alt="Profile" className="size-24 rounded-full object-cover" />}
          <Field label="Profile Image (optional)"><ImageUpload onUploaded={setImage} /></Field>
          <Field label="Full Name"><Input name="name" defaultValue={user.name} required maxLength={60} /></Field>
          {user.role === "vendor" && (
            <Field label="Restaurant Name"><Input name="businessName" defaultValue={user.businessName || ""} required maxLength={80} /></Field>
          )}
          <Field label="Phone"><Input name="phone" defaultValue={user.phone || ""} maxLength={20} /></Field>
          <Field label="Address"><Input name="address" defaultValue={user.address || ""} maxLength={300} /></Field>
          <Button disabled={busy}>{busy ? "Saving..." : "Save Changes"}</Button>
        </form>
      </Card>
    </>
  );
}
