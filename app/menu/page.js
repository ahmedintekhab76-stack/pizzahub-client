import { Suspense } from "react";
import { BrowseMenu } from "@/components/menu/browse";
import { Loader } from "@/components/states";

export default function MenuPage() {
  // useSearchParams needs a Suspense boundary for the production build
  return (
    <Suspense fallback={<Loader />}>
      <BrowseMenu />
    </Suspense>
  );
}
