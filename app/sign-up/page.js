import { Suspense } from "react";
import { SignUpForm } from "@/components/auth-forms";
import { Loader } from "@/components/states";

export default function Page() {
  return (
    <Suspense fallback={<Loader />}>
      <SignUpForm />
    </Suspense>
  );
}
