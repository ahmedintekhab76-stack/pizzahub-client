import { auth } from "../lib/auth.js";
import { client, db } from "../lib/db.js";

const { DEMO_PASSWORD } = process.env;
if (!DEMO_PASSWORD) {
  console.error("Set DEMO_PASSWORD in .env.local");
  process.exit(1);
}

const users = db.collection("users");
const items = db.collection("menuItems");
const nextYear = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);

async function vendor(name, email, businessName, premium) {
  if (!(await users.findOne({ email }))) {
    await auth.api.signUpEmail({ body: { name, email, password: DEMO_PASSWORD } });
  }
  const extra = { role: "vendor", businessName };
  if (premium) Object.assign(extra, { subscriptionPlan: "premium", subscriptionExpiresAt: nextYear });
  await users.updateOne({ email }, { $set: extra });
  return users.findOne({ email });
}

const forno = await vendor("Forno d'Oro Owner", "forno@pizzahub.com", "Forno d'Oro", true);
const smoky = await vendor("Smoky Stone Owner", "smokystone@pizzahub.com", "Smoky Stone Oven", true);
const verde = await vendor("Verde Fresca Owner", "verdefresca@pizzahub.com", "Verde Fresca", false);
const crumb = await vendor("Golden Crumb Owner", "goldencrumb@pizzahub.com", "Golden Crumb Bakehouse", false);

// item name -> new owner
const moves = {
  "Classic Margherita": forno,
  "Truffle Mushroom": forno,
  "Margherita Fresca": forno,
  "Rosemary Cherry Tomato": forno,
  "Double Pepperoni": smoky,
  "Beef Feast": smoky,
  "Spicy Chicken Wings": smoky,
  "Garden Veggie": verde,
  "Garlic Bread Sticks": crumb,
  "Chocolate Lava Cake": crumb,
  "Iced Cola": crumb,
};

let moved = 0;
for (const [itemName, owner] of Object.entries(moves)) {
  const result = await items.updateMany({ itemName }, { $set: { vendorId: owner._id } });
  moved += result.modifiedCount;
}

console.log(`Done. ${moved} items moved to their own restaurants.`);
await client.close();
