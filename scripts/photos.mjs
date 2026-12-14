// Downloads free HD food photos from Unsplash into public/images.
// Run with: node scripts/photos.mjs
import { existsSync, writeFileSync } from "node:fs";

const photos = {
  margherita: "a-margherita-pizza-with-fresh-basil-and-tomatoes-OHKYsQUnLwQ",
  veggie: "vegetable-pizza-with-peppers-and-jalapenos-dUIdbLLEefo",
  pepperoni: "a-whole-pepperoni-pizza-on-a-dark-background-fHX9cScxh4o",
  meat: "pizza-with-sausage-and-mushrooms-a66sGfOnnqQ",
  truffle: "a-pizza-with-mushrooms-and-ham-on-a-wooden-board-Ew_9G3UfsA0",
  bread: "toasted-garlic-bread-on-plate-vPqXydlPxDI",
  wings: "fried-chicken-gE28aTnlqJA",
  drink: "a-glass-filled-with-ice-and-coke-on-a-table-zJnhOqGDru0",
  cake: "chocolate-souffle-with-ice-cream-on-a-plate-g1wZMtzpRy8",
};

if (!existsSync("public/images")) {
  console.error("Run this inside the pizzahub-client folder.");
  process.exit(1);
}

for (const [name, slug] of Object.entries(photos)) {
  const id = slug.slice(-11); // the last 11 characters are the photo ID
  try {
    const response = await fetch(`https://unsplash.com/photos/${id}/download?force=true&w=1600`);
    const type = response.headers.get("content-type") || "";
    if (!response.ok || !type.startsWith("image/jpeg")) throw new Error(`status ${response.status}`);
    writeFileSync(`public/images/${name}.jpg`, Buffer.from(await response.arrayBuffer()));
    console.log("OK    ", name);
  } catch (error) {
    console.log("FAILED", name, `(${error.message}) -> https://unsplash.com/photos/${slug}`);
  }
}
