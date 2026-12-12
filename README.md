# Arcane Network Store — frontend starter

This is the first working frontend stage of the custom Arcane Network store.

## Included
- Dark Arcane-themed responsive storefront
- Product categories for ranks and crate keys
- Product cards using the prices already established for Arcane
- Working cart with quantity controls and subtotal
- Minecraft username field
- Checkout preview state (no real payment is taken)
- Mobile navigation and responsive layouts

## Requirements
- Node.js 20 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Build
```bash
npm run build
```

## Important — current stage
This is a frontend prototype, not a live payment system. Checkout is intentionally disabled. It does not collect card details, connect to PayPal, create real orders, or deliver items to Minecraft.

The next stages are:
1. Backend API and MySQL schema for products, customers, orders and payment events.
2. Secure admin dashboard.
3. Payment provider selection and sandbox integration for cards and PayPal. Provider eligibility must be confirmed for a Serbia-based operator before accepting real payments.
4. Verified payment webhooks and an authenticated Minecraft delivery bridge. Never grant ranks/items based only on a browser redirect.
5. Deployment, domain and production security.

## Product pricing
Rank and key prices are the values provided for Arcane Network in the project brief. Arc Coins are shown as coming soon because no package prices have been finalized.

## Configuration
Product data is currently in `src/App.tsx`. It will move to the backend/catalog in the next stage.
