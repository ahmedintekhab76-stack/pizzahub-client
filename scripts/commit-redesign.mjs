import { execFileSync } from "node:child_process";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" });

const groups = [
  ["Add Ember colour theme, film grain and animation styles", ["app/globals.css", "components/providers.jsx", "app/template.js"]],
  ["Add magnetic hover, spotlight card and photo fallback components", ["components/magnetic.jsx", "components/spot-card.jsx", "components/photo.jsx"]],
  ["Restyle button, logo and add sliding dark mode switch", ["components/ui/button.jsx", "components/logo.jsx", "components/theme-toggle.jsx"]],
  ["Redesign navbar with sliding pill and scroll progress bar", ["components/navbar.jsx"]],
  ["Redesign home hero with cursor tilt and Surprise me button", ["components/home/hero.jsx"]],
  ["Add animated home sections, category strip and final call to action", ["components/home/reveal.jsx", "components/home/sections.jsx", "components/home/featured.jsx", "app/page.js"]],
  ["Redesign menu item card with price tag and hover light", ["components/menu/item-card.jsx"]],
  ["Add category pills, active filter chips and loading skeleton to browse menu", ["components/menu/browse.jsx", "components/states.jsx"]],
  ["Add quick delivery dates, mobile order bar and related items to item details", ["components/menu/item-details.jsx"]],
  ["Redesign sign in and sign up layout", ["components/auth-forms.jsx"]],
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
