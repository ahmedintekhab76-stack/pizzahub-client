// Makes the site use your real food photos. Prices are not changed.
// Run with: node --env-file=.env.local scripts/images.mjs
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { client, db } from "../lib/db.js";

function edit(file, from, to) {
  writeFileSync(file, readFileSync(file, "utf8").replaceAll(from, () => to));
}

const items = db.collection("menuItems");

// Real photos: used only for the files you put in public/images
const missing = [];
for (const name of ["margherita", "veggie", "pepperoni", "meat", "truffle", "bread", "wings", "drink", "cake"]) {
  const ext = ["jpg", "jpeg", "png", "webp"].find((e) => existsSync(`public/images/${name}.${e}`));
  if (!ext) {
    missing.push(name);
    continue;
  }
  const oldUrl = `/images/${name}.svg`;
  const newUrl = `/images/${name}.${ext}`;
  await items.updateMany({ images: oldUrl }, { $set: { "images.$": newUrl } });
  edit("components/home/hero.jsx", oldUrl, newUrl);
  // Category cards on the home page
  edit("components/home/sections.jsx", `"${name}"`, `"${name}.${ext}"`);
}
// The category list now needs a file extension on every name
edit("components/home/sections.jsx", "/images/${categoryImages[i]}.svg", "/images/${categoryImages[i]}");
let sections = readFileSync("components/home/sections.jsx", "utf8");
sections = sections.replace(/const categoryImages = \[(.*)\];/, (line, list) =>
  `const categoryImages = [${list.replace(/"(\w+)"/g, '"$1.svg"')}];`
);
writeFileSync("components/home/sections.jsx", sections);

console.log("Done.");
if (missing.length) console.log("No photo yet for:", missing.join(", "));
await client.close();
