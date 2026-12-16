# PizzaHub (Client)

PizzaHub is a role-based pizza ordering and delivery platform for customers, restaurants and admins.

## Links
- Live site: https://pizzahub-intekhab.netlify.app/
- Server repository: https://github.com/ahmedintekhab76-stack/pizzahub-server

## Features
- Email/password and Google sign in (Better Auth), Customer and Vendor roles
- Home page with featured items, categories and animations
- Browse menu with search, filters and price sorting
- Separate dashboards with charts for Customer, Vendor and Admin
- Stripe Premium subscription for vendors
- Optional features: dark/light mode and order status timeline
- Loading, empty, error and 404 states, toast messages, responsive layout

## Technology (npm packages)
next, react, react-dom, better-auth, mongodb, motion, sonner, recharts, next-themes, lucide-react, react-icons, class-variance-authority, clsx, tailwind-merge, @radix-ui/react-slot, @radix-ui/react-dropdown-menu, tailwindcss, @fontsource-variable/figtree, @fontsource-variable/bricolage-grotesque

UI components follow the ShadCN pattern (`components/ui`).

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the values
3. `npm run seed` (creates admin, demo accounts and demo menu)
4. `npm run dev`, then open http://localhost:3000 (start the server too)

## Environment variables
`NEXT_PUBLIC_API_URL`, `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `MONGODB_URI`, `DB_NAME`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `DEMO_PASSWORD`

## Challenge: search and sorting
The Browse Menu page keeps the filters in the URL and passes them to `GET /api/menu`.

## Challenge: authentication flow
Better Auth keeps a cookie session on this app. Private pages check it on the server (`lib/guard.js`), so reloading keeps you signed in. For API calls the app gets a short-lived JWT (`lib/api.js`), which the Express server verifies.

## Appearance
A warm tomato, orange and cream theme with consistent headings, buttons and equal-size cards.
