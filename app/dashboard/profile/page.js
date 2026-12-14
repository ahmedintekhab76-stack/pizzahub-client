import { requireUser } from "@/lib/guard";
import { ProfileForm } from "@/components/dashboard/profile-form";

export default async function ProfilePage() {
  const u = await requireUser("/dashboard/profile");
  const { name, email, image, role, businessName, phone, address } = u;
  return <ProfileForm user={{ name, email, image, role, businessName, phone, address }} />;
}
