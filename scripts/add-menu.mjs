// Adds more restaurants and more food to the menu (safe to run again).
// Run with: node --env-file=.env.local scripts/add-menu.mjs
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

const napoli = await users.findOne({ email: "vendor@pizzahub.com" });
const bella = await vendor("Bella Roma Owner", "bellaroma@pizzahub.com", "Bella Roma Pizzeria", true);
const green = await vendor("Green Crust Owner", "greencrust@pizzahub.com", "Green Crust Kitchen", false);
const spice = await vendor("Spice Route Owner", "spiceroute@pizzahub.com", "Spice Route Oven", false);
const sweet = await vendor("Sweet Sip Owner", "sweetsip@pizzahub.com", "Sweet Sip Cafe", false);

const C = {
  classic: "Classic Pizzas", veg: "Vegetarian Pizzas", meat: "Meat Lovers",
  special: "Specialty / Gourmet Pizzas", side: "Sides & Appetizers", drink: "Beverages & Desserts",
};

// [vendor, name, category, price, location, image file, description]
const menu = [
  [napoli, "Quattro Formaggi", C.classic, 10.5, "GEC, Chattogram", "four-cheese", "Mozzarella, cheddar, parmesan and cream cheese melted on a crisp base."],
  [napoli, "Margherita Fresca", C.classic, 9.0, "GEC, Chattogram", "fresca", "Ripe tomatoes, fresh basil and creamy mozzarella, finished with olive oil."],
  [napoli, "Rosemary Cherry Tomato", C.classic, 11.5, "Khulshi, Chattogram", "rosemary", "Sweet cherry tomatoes, mozzarella and a hint of rosemary."],
  [napoli, "Calzone Napoletano", C.special, 10.75, "GEC, Chattogram", "calzone", "Folded oven-baked pizza stuffed with cheese, ham and herbs."],
  [napoli, "Spaghetti Pomodoro", C.side, 7.25, "GEC, Chattogram", "pomodoro", "Spaghetti in a slow-cooked tomato and basil sauce."],
  [napoli, "Tiramisu Classico", C.drink, 5.5, "Khulshi, Chattogram", "tiramisu", "Coffee soaked layers with mascarpone cream and cocoa."],
  [bella, "Hawaiian Delight", C.meat, 11.25, "Agrabad, Chattogram", "hawaiian", "Sweet pineapple, smoked ham and stretchy mozzarella."],
  [bella, "Pepperoni & Ham Fiesta", C.meat, 12.0, "Agrabad, Chattogram", "pepham", "Pepperoni and ham slices on a rich tomato sauce."],
  [bella, "Sausage Mushroom Olive", C.meat, 12.75, "Agrabad, Chattogram", "sausage", "Spiced sausage, mushrooms and black olives."],
  [bella, "Hot Honey Pepperoni", C.special, 13.0, "Agrabad, Chattogram", "hothoney", "Crispy pepperoni drizzled with chilli infused honey."],
  [bella, "Spaghetti Bolognese", C.side, 8.25, "Agrabad, Chattogram", "bolognese", "Spaghetti with a slow cooked beef and tomato sauce."],
  [bella, "Creamy Garlic Pasta", C.side, 7.75, "Agrabad, Chattogram", "creamypasta", "Pasta in a silky garlic cream sauce with herbs."],
  [bella, "Strawberry Gelato", C.drink, 3.75, "Agrabad, Chattogram", "gelato", "Cold, creamy gelato made with real strawberries."],
  [green, "Bell Pepper Delight", C.veg, 9.5, "GEC, Chattogram", "bellpepper", "Green, red and yellow peppers with onion and mozzarella."],
  [green, "Veggie Supreme", C.veg, 10.0, "GEC, Chattogram", "supreme", "A loaded garden pizza with seven fresh vegetables."],
  [green, "Spinach & Tomato", C.veg, 9.75, "GEC, Chattogram", "spinach", "Baby spinach, tomatoes and garlic on a thin crust."],
  [spice, "Buffalo Wings", C.side, 7.0, "Halishahar, Chattogram", "buffalo", "Crispy wings tossed in tangy buffalo sauce, served with a dip."],
  [spice, "Crispy Fries", C.side, 3.5, "Halishahar, Chattogram", "fries", "Golden fries with sea salt, perfect with any pizza."],
  [spice, "Cheesy Garlic Toast", C.side, 4.5, "Halishahar, Chattogram", "toast", "Toasted bread with melted cheese, garlic and herbs."],
  [sweet, "Chocolate Milkshake", C.drink, 4.75, "Khulshi, Chattogram", "milkshake", "Thick chocolate shake topped with whipped cream."],
  [sweet, "Fresh Lemonade", C.drink, 2.75, "Khulshi, Chattogram", "lemonade", "Freshly squeezed lemon, ice and a pinch of mint."],
  [sweet, "Brownie with Chocolate Sauce", C.drink, 4.9, "Khulshi, Chattogram", "brownie", "Fudgy brownies with warm chocolate sauce."],
];

let added = 0;
for (const [owner, itemName, category, price, location, image, description] of menu) {
  if (!owner) continue;
  if (await items.findOne({ vendorId: owner._id, itemName })) continue;
  await items.insertOne({
    vendorId: owner._id, itemName, category, price, location, description,
    images: [`/images/${image}.jpg`],
    status: "approved",
    createdAt: new Date(Date.now() - added * 45000),
  });
  added++;
}

console.log(`Done. ${added} new items added.`);
await client.close();
