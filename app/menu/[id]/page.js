import { requireUser } from "@/lib/guard";
import { ItemDetails } from "@/components/menu/item-details";

export default async function ItemPage({ params }) {
  const { id } = await params;
  const user = await requireUser(`/menu/${id}`); // private page
  return <ItemDetails id={id} user={{ role: user.role, address: user.address }} />;
}
