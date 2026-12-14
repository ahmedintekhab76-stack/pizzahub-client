import { requireRole } from "@/lib/guard";

export default async function Layout({ children }) {
  await requireRole("customer");
  return children;
}
