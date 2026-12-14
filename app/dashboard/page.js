import { redirect } from "next/navigation";
import { requireUser } from "@/lib/guard";

export default async function DashboardHome() {
  const user = await requireUser();
  redirect(`/dashboard/${user.role}`);
}
