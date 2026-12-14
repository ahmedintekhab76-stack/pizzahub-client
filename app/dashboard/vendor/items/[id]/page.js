"use client";
import { useParams } from "next/navigation";
import { useApi } from "@/lib/use-api";
import { DataView, PageTitle } from "@/components/states";
import { ItemForm } from "@/components/dashboard/item-form";

export default function EditItem() {
  const { id } = useParams();
  const state = useApi(`/api/vendor/items/${id}`);
  return (
    <>
      <PageTitle title="Edit Menu Item">Saving sends the item for approval again.</PageTitle>
      <DataView state={state}>{(item) => <ItemForm item={item} />}</DataView>
    </>
  );
}
