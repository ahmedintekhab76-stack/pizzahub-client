"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Photo } from "@/components/photo";
import { Field, Input, NativeSelect } from "@/components/ui/form";

// Only allow paths inside our own website as the redirect target
function useNextPage() {
  const value = useSearchParams().get("callbackURL");
  return value && /^\/(?![\/\\])/.test(value) ? value : "/dashboard";
}

function GoogleButton({ callbackURL }) {
  async function google() {
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL });
    if (error) toast.error(error.message || "Google sign in is not available");
  }
  return (
    <Button type="button" variant="outline" className="w-full" onClick={google}>
      <FcGoogle className="size-5" /> Continue with Google
    </Button>
  );
}

function Shell({ title, children }) {
  return (
    <div className="mx-auto grid max-w-5xl items-stretch gap-6 px-4 py-12 md:grid-cols-2">
      {/* Picture side: hidden on small screens */}
      <div className="relative hidden overflow-hidden rounded-3xl md:block">
        <Photo src="/images/margherita.jpg" alt="" className="photo-warm absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 space-y-3 p-8 text-white">
          <h2 className="text-3xl font-extrabold">Your next slice is a few taps away.</h2>
          <p className="text-white/80">Order ahead, follow the status and support local pizza shops.</p>
        </div>
      </div>
      <Card className="space-y-5 self-center p-7">
        <h1 className="text-center text-3xl font-extrabold">{title}</h1>
        {children}
      </Card>
    </div>
  );
}

export function SignInForm() {
  const next = useNextPage();
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    const form = Object.fromEntries(new FormData(event.currentTarget));
    const { error } = await authClient.signIn.email(form);
    if (error) {
      toast.error(error.message || "Sign in failed");
      return setBusy(false);
    }
    toast.success("Welcome back!");
    // /dashboard sends each role to its own dashboard
    window.location.assign(next);
  }

  return (
    <Shell title="Sign In">
      <form onSubmit={submit} className="space-y-4">
        <Field label="Email"><Input type="email" name="email" required /></Field>
        <Field label="Password"><Input type="password" name="password" required /></Field>
        <Button fx="arrow" className="w-full" disabled={busy}>{busy ? "Signing in..." : "Sign In"}</Button>
      </form>
      <GoogleButton callbackURL={next} />
      <p className="text-center text-sm">New here? <Link className="font-bold text-primary" href="/sign-up">Sign Up</Link></p>
    </Shell>
  );
}

export function SignUpForm() {
  const next = useNextPage();
  const [role, setRole] = useState("customer");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));
    if (!/^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(form.password)) {
      return toast.error("Password needs 6+ characters with an uppercase and a lowercase letter");
    }
    setBusy(true);
    const { error } = await authClient.signUp.email({ ...form, image: form.image || undefined });
    if (error) {
      toast.error(error.message || "Sign up failed");
      return setBusy(false);
    }
    toast.success("Account created!");
    window.location.assign(next);
  }

  return (
    <Shell title="Sign Up">
      <form onSubmit={submit} className="space-y-4">
        <Field label="Full Name"><Input name="name" required maxLength={60} /></Field>
        <Field label="Email"><Input type="email" name="email" required /></Field>
        <Field label="Password"><Input type="password" name="password" required minLength={6} /></Field>
        <Field label="Profile Image URL (optional)"><Input type="url" name="image" placeholder="https://..." /></Field>
        <Field label="Account Role">
          <NativeSelect name="role" value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="customer">Customer</option>
            <option value="vendor">Vendor (Restaurant Owner)</option>
          </NativeSelect>
        </Field>
        {role === "vendor" && <Field label="Restaurant Name"><Input name="businessName" required maxLength={80} /></Field>}
        <Button fx="jelly" className="w-full" disabled={busy}>{busy ? "Creating account..." : "Create Account"}</Button>
      </form>
      <GoogleButton callbackURL={next} />
      <p className="text-center text-xs text-muted">With Google you choose your role after signing in.</p>
      <p className="text-center text-sm">Have an account? <Link className="font-bold text-primary" href="/sign-in">Sign In</Link></p>
    </Shell>
  );
}
