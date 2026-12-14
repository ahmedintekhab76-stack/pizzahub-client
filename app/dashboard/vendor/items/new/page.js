import { PageTitle } from "@/components/states";
import { ItemForm } from "@/components/dashboard/item-form";

export default function NewItem() {
  return (
    <>
      <PageTitle title="Add Menu Item">Free plan: up to 3 active items. Premium: unlimited.</PageTitle>
      <ItemForm />
    </>
  );
}
