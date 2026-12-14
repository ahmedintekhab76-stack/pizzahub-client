import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Join Tailwind class names safely (used by every ShadCN component)
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const money = (value) => `$${Number(value || 0).toFixed(2)}`;

export const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "-";

export const CATEGORIES = [
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty / Gourmet Pizzas",
  "Sides & Appetizers",
  "Beverages & Desserts",
];
