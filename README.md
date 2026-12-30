<h1 align="center">Brasa POS</h1>

<p align="center">
  A point of sale interface for restaurants, with menu search, category filters and live order totals.
</p>

<p align="center">
  <a href="https://brasa-pos-sxc.vercel.app"><strong>Live demo</strong></a> ·
  <a href="https://github.com/softXcruz/brasa-pos/issues">Report a bug</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Tailwind_CSS-0F172A?logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/shadcn%2Fui-000000?logo=shadcnui&logoColor=white" alt="shadcn/ui">
</p>

![Brasa POS main view](./public/main.webp)

| Dark theme | Mobile | Order created |
| --- | --- | --- |
| ![Dark theme](./public/dark.webp) | ![Mobile view](./public/mobile.webp) | ![Order created notification](./public/order.webp) |

## About

I built this to practice state management and responsive layouts in React with TypeScript: an order that changes as products are added, a menu that can be searched and filtered, and one screen that works on desktop and mobile.

This is a front-end demo. The menu is local data, orders are not saved, and the "Add product" and "Add table" forms are interface only for now.

## What it does

- Shows 32 products in 7 categories, with a count for each one.
- Searches the menu by name, combined with the category filter.
- Builds an order where you can change quantities or remove products.
- Calculates the subtotal, a 5% tax and the total.
- Creates the order, clears the panel and shows a confirmation.
- Shows the order as a side panel on desktop and a drawer on smaller screens.
- Remembers the light or dark theme, and follows the system preference on the first visit.

## Stack

- React 19 and TypeScript
- Vite
- Tailwind CSS v4, shadcn/ui and Base UI
- Lucide for icons

## Technical decisions and what I learned

**A custom hook for the order.** `useOrder` holds the order and the actions that change it, so the components only receive data and functions.

**Derived data instead of extra state.** Filtered products, subtotal, tax and total are calculated from the current state, so they cannot get out of sync.

**Types built from other types.** `OrderProduct` extends `Product` with a quantity, and a product's category is every `CategoryId` except `"all"`, which only exists as a filter.

**One order panel, two layouts.** The same `OrderPanel` component is used in the desktop sidebar and in the mobile drawer.

**Motion that respects preferences.** Adding a product animates it with the Web Animations API, and the animation is skipped when the user prefers reduced motion.

## Credits

Built by [softXcruz](https://github.com/softXcruz). Products and prices are fictional.
