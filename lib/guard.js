import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

// Runs on the server, so reloading a private page keeps the user logged in
export async function requireUser(path = "/dashboard") {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect(`/sign-in?callbackURL=${encodeURIComponent(path)}`);
  if (session.user.isBlocked) redirect("/blocked");
  if (session.user.needsRole) redirect("/choose-role");
  return session.user;
}

// Changing the URL by hand cannot open another role's dashboard
export async function requireRole(role) {
  const user = await requireUser(`/dashboard/${role}`);
  if (user.role !== role) redirect(`/dashboard/${user.role}`);
  return user;
}
