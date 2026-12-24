// Makes one clear git commit for each part of this update.
// Run with: node scripts/commit-update2.mjs
import { execFileSync } from "node:child_process";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" });

const groups = [
  ["Add button motion kit: shine, slide, pulse, glow, wiggle, arrow, jelly, shake and key", ["app/globals.css", "components/ui/button.jsx"]],
  ["Add ripple effect, cursor glow and opening screen", ["components/motion-fx.jsx", "components/providers.jsx"]],
  ["Add word by word heading animation and 3D tilt component", ["components/home/reveal.jsx", "components/tilt.jsx"]],
  ["Make Why Choose cards open into live detail panels", ["components/home/why-choose.jsx", "components/home/sections.jsx"]],
  ["Animate hero heading and give call to action buttons their own motion", ["components/home/hero.jsx"]],
  ["Give menu card and order buttons their own motion", ["components/menu/item-card.jsx", "components/menu/item-details.jsx"]],
  ["Add motion to sign in, sign up and dashboard action buttons", ["components/auth-forms.jsx", "app/dashboard"]],
  ["Add photo placeholder for items without a picture", ["components/photo.jsx", "public/images/placeholder.svg"]],
  ["Add script to add 22 new menu items and four new restaurants", ["scripts/add-menu.mjs"]],
  ["Add script to download new food photos", ["scripts/get-photos.mjs", "scripts/commit-update2.mjs"]],
];

let made = 0;
for (const [message, files] of groups) {
  git("add", "--", ...files);
  if (git("diff", "--cached", "--name-only").trim() === "") continue; // nothing changed here
  git("commit", "-m", message);
  console.log("Committed:", message);
  made += 1;
}
console.log(`\n${made} commits created. Now run: git push`);
