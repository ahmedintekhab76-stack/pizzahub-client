import { Suspense } from "react";
import { SignInForm } from "@/components/auth-forms";
import { Loader } from "@/components/states";

export default function Page() {
  return (
    <Suspense fallback={<Loader />}>
      <SignInForm />
    </Suspense>
  );
}
