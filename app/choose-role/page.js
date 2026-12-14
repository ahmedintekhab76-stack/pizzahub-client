import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { ChooseRoleForm } from "@/components/choose-role-form";

export default async function ChooseRolePage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");
  if (!session.user.needsRole) redirect("/dashboard");
  return <ChooseRoleForm />;
}
