// Creates the admin, a demo vendor, a demo customer and demo menu items.
// Run once with: npm run seed
import { auth } from "../lib/auth.js";
import { client, db } from "../lib/db.js";

const { ADMIN_EMAIL, ADMIN_PASSWORD, DEMO_PASSWORD } = process.env;
if (!ADMIN_EMAIL || !ADMIN_PASSWORD || !DEMO_PASSWORD) {
  console.error("Set ADMIN_EMAIL, ADMIN_PASSWORD and DEMO_PASSWORD in .env.local");
  process.exit(1);
}

const users = db.collection("users");

async function createUser(name, email, password, extra) {
  if (!(await users.findOne({ email }))) {
    await auth.api.signUpEmail({ body: { name, email, password } });
  }
  // Roles are set directly in the database: the public API never allows admin
  await users.updateOne({ email }, { $set: extra });
  return users.findOne({ email });
}

await createUser("PizzaHub Admin", ADMIN_EMAIL.toLowerCase(), ADMIN_PASSWORD, { role: "admin" });
await createUser("Demo Customer", "customer@pizzahub.com", DEMO_PASSWORD, { role: "customer" });
const nextYear = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);
const vendor = await createUser("Demo Vendor", "vendor@pizzahub.com", DEMO_PASSWORD, {
  role: "vendor",
  businessName: "Napoli Corner",
  subscriptionPlan: "premium",
  subscriptionExpiresAt: nextYear,
});

const demo = [
  ["Classic Margherita", "Classic Pizzas", 8.5, "GEC, Chattogram", "margherita", "Tomato sauce, fresh mozzarella and basil on a thin crust."],
  ["Garden Veggie", "Vegetarian Pizzas", 9.25, "Agrabad, Chattogram", "veggie", "Bell peppers, olives and mushrooms with mozzarella."],
  ["Double Pepperoni", "Meat Lovers", 11.0, "GEC, Chattogram", "pepperoni", "A generous layer of beef pepperoni and extra cheese."],
  ["Beef Feast", "Meat Lovers", 12.5, "Halishahar, Chattogram", "meat", "Spiced beef chunks and pepperoni with a smoky sauce."],
  ["Truffle Mushroom", "Specialty / Gourmet Pizzas", 13.75, "Khulshi, Chattogram", "truffle", "White sauce, mushrooms and a touch of truffle oil."],
  ["Garlic Bread Sticks", "Sides & Appetizers", 4.0, "GEC, Chattogram", "bread", "Oven baked sticks with garlic butter and herbs."],
  ["Spicy Chicken Wings", "Sides & Appetizers", 6.5, "Agrabad, Chattogram", "wings", "Six wings glazed with a hot sauce."],
  ["Iced Cola", "Beverages & Desserts", 1.5, "GEC, Chattogram", "drink", "Chilled cola served with ice."],
  ["Chocolate Lava Cake", "Beverages & Desserts", 4.75, "Khulshi, Chattogram", "cake", "Warm cake with a soft chocolate centre."],
];

const items = db.collection("menuItems");
if (!(await items.countDocuments({ vendorId: vendor._id }))) {
  await items.insertMany(
    demo.map(([itemName, category, price, location, image, description], i) => ({
      vendorId: vendor._id, itemName, category, price, location, description,
      images: [`/images/${image}.svg`],
      status: "approved",
      createdAt: new Date(Date.now() - i * 60000),
    }))
  );
}

console.log("Seed complete. Admin:", ADMIN_EMAIL);
await client.close();
