# The Royal Fashion Hub — Demo E-Commerce Website

A fully responsive, animated clothing store built with plain **HTML, CSS and JavaScript**.
Data (users, products, cart, favorites, orders) is stored in the browser's `localStorage`,
so it works as a complete offline demo — no backend or build step required.

## How to run
Just open `index.html` in a browser (double-click, or right-click → Open With → your browser).
Because it uses `localStorage`, everything you do (register, add to cart, place orders,
add products as an owner/admin) is saved in that browser until you clear site data.

For the best experience (some browsers restrict local file access for iframes/fonts),
you can also serve it locally:
```
cd royal-fashion-hub
python3 -m http.server 8000
```
then visit `http://localhost:8000`.

## Demo accounts
| Role | Email | Password |
|---|---|---|
| 👑 Admin | admin@royalfashionhub.com | admin123 |
| 🏬 Shop Owner (Menswear) | owner@royalfashionhub.com | owner123 |
| 🏬 Shop Owner (Women & Kids) | owner2@royalfashionhub.com | owner123 |
| 🧍 Customer | customer@demo.com | customer123 |

You can also register a brand-new Customer or Shop Owner account from `register.html`.

## The three modules
- **Customer** — browse by category, search & sort, product detail pages with size/color
  selection, favorites, cart, checkout (delivery + demo payment: Card / UPI / COD), order
  tracking with a status stepper, editable profile & saved address, contact form.
- **Shop Owner** (`owner.html`) — dashboard stats, add/edit/delete only their own products,
  view orders that contain their products.
- **Admin** (`admin.html`) — store-wide dashboard, manage every product & order (with status
  updates), manage all users/shop owners, read contact messages.

## Structure
```
index.html          shop.html         product.html       cart.html
checkout.html        login.html        register.html       profile.html
favorites.html        contact.html       admin.html          owner.html
css/style.css         — design tokens, dark/light theme, animations, responsive layout
js/data.js            — seed products, categories, starter accounts
js/store.js           — localStorage "database" layer (Users, Products, Cart, Orders...)
js/ui.js               — shared header/footer, theme toggle, toasts, modal, scroll reveal
js/admin.js / owner.js — module-specific dashboard logic
assets/logo.svg        — the Royal Fashion Hub crest logo
```

## Notes
- Payment is a **visual demo only** — no real transaction is processed.
- Product photography is hotlinked from Unsplash; if any single photo fails to load, a
  branded gold-on-emerald placeholder appears automatically instead of a broken image icon.
- Dark/light mode is toggled from the header switch and persists across visits.
