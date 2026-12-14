import { requireUser } from "@/lib/guard";
import { Sidebar } from "@/components/dashboard/sidebar";

export default async function DashboardLayout({ children }) {
  const user = await requireUser();
  return (
    <div className="flex min-h-[80vh] flex-col lg:flex-row">
      <Sidebar user={{ name: user.name, role: user.role }} />
      <div className="min-w-0 flex-1 p-4 sm:p-8">{children}</div>
    </div>
  );
}
