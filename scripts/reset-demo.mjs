import { auth } from "../lib/auth.js";
import { client, db } from "../lib/db.js";

const password = process.env.DEMO_PASSWORD;
if (!password || !/^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(password)) {
  console.error("DEMO_PASSWORD in .env.local needs 6+ characters with an uppercase and a lowercase letter.");
  process.exit(1);
}

const users = db.collection("users");
const context = await auth.$context;
const hash = await context.password.hash(password);

for (const [name, email, extra] of [
  ["Demo Customer", "customer@pizzahub.com", { role: "customer" }],
  ["Demo Vendor", "vendor@pizzahub.com", { role: "vendor", businessName: "Napoli Corner" }],
]) {
  if (!(await users.findOne({ email }))) {
    await auth.api.signUpEmail({ body: { name, email, password } });
  }
  const user = await users.findOne({ email });
  await context.internalAdapter.updatePassword(String(user._id), hash);
  await users.updateOne({ email }, { $set: { ...extra, isBlocked: false, needsRole: false } });
  console.log("Password set for", email);
}
await client.close();
