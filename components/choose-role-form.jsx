"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input, NativeSelect } from "@/components/ui/form";

export function ChooseRoleForm() {
  const [role, setRole] = useState("customer");

  async function submit(event) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    try {
      await api("/api/users/role", { method: "PATCH", body });
      toast.success("Role saved");
      window.location.assign("/dashboard");
    } catch (e) {
      toast.error(e.message);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <Card className="p-7">
        <form onSubmit={submit} className="space-y-4">
          <h1 className="text-3xl font-extrabold">How will you use PizzaHub?</h1>
          <Field label="Account Role">
            <NativeSelect name="role" value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="customer">Customer</option>
              <option value="vendor">Vendor (Restaurant Owner)</option>
            </NativeSelect>
          </Field>
          {role === "vendor" && <Field label="Restaurant Name"><Input name="businessName" required /></Field>}
          <Button className="w-full">Continue</Button>
        </form>
      </Card>
    </div>
  );
}
