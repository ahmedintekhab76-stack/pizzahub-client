// Downloads the new food photos (free Unsplash photos) into public/images.
// Run with: node scripts/get-photos.mjs
// Photos you already have are skipped, so it is safe to run again.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

// [file name, Unsplash photo id]
const PHOTOS = [
  ["four-cheese", "7wM-Ad3p56E"],
  ["fresca", "BFDriRe48wg"],
  ["rosemary", "MQUqbmszGGM"],
  ["calzone", "6jOG00umfag"],
  ["pomodoro", "DvB76M-JAQA"],
  ["tiramisu", "v5m_Dm7BQ_c"],
  ["hawaiian", "Vv5u98EFfWk"],
  ["pepham", "_P76trHTWDE"],
  ["sausage", "a66sGfOnnqQ"],
  ["hothoney", "jRd2xm7JMx0"],
  ["bolognese", "khQeenz99H0"],
  ["creamypasta", "w0GyGNyGo6Y"],
  ["gelato", "TLD6iCOlyb0"],
  ["bellpepper", "BAxltdUdVsc"],
  ["supreme", "yDKHJxfiWDk"],
  ["spinach", "RNtDCoV7o4c"],
  ["buffalo", "gE28aTnlqJA"],
  ["fries", "YOW3de4wEDk"],
  ["toast", "ZibrloV_aEY"],
  ["milkshake", "YVxHK6pXdDw"],
  ["lemonade", "TvX0t4RxlFg"],
  ["brownie", "2UeBOL7UD34"],
];

const headers = { "User-Agent": "Mozilla/5.0 (PizzaHub student project)" };

async function getImage(url) {
  const res = await fetch(url, { headers, redirect: "follow" });
  if (!res.ok || !(res.headers.get("content-type") || "").startsWith("image/")) return null;
  const bytes = Buffer.from(await res.arrayBuffer());
  return bytes.length > 20000 ? bytes : null;
}

async function download(id) {
  // Way 1: the official download link of the photo page
  let bytes = await getImage(`https://unsplash.com/photos/${id}/download?force=true&w=1400`).catch(() => null);
  if (bytes) return bytes;
  // Way 2: read the real image address from the photo page
  const page = await fetch(`https://unsplash.com/photos/${id}`, { headers }).then((r) => r.text()).catch(() => "");
  const found = page.match(/https:\/\/images\.unsplash\.com\/photo-[\w-]+/);
  if (found) bytes = await getImage(`${found[0]}?w=1400&q=80&fm=jpg&fit=crop`).catch(() => null);
  return bytes;
}

mkdirSync("public/images", { recursive: true });
const failed = [];
for (const [name, id] of PHOTOS) {
  const file = `public/images/${name}.jpg`;
  if (existsSync(file)) {
    console.log("skip  ", name);
    continue;
  }
  const bytes = await download(id);
  if (bytes) {
    writeFileSync(file, bytes);
    console.log("saved ", name);
  } else {
    failed.push([name, id]);
    console.log("FAILED", name);
  }
}

if (failed.length) {
  console.log("\nThese could not be downloaded. Open the link, press Download, and save the file with the name shown:");
  for (const [name, id] of failed) console.log(`  https://unsplash.com/photos/${id}  ->  public/images/${name}.jpg`);
} else {
  console.log("\nAll photos are ready.");
}
