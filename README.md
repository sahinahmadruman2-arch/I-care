# I CARE — Sunglasses Store

A responsive, editorial-style sunglasses storefront built with plain HTML, CSS and JavaScript.

## Features
- Responsive product catalogue with categories, search and sorting.
- Product cards with photos, prices in Bangladeshi taka (BDT), and wishlist controls.
- Shopping bag with quantity controls and subtotal.
- Cash-on-delivery checkout demo.
- Local product manager for previewing and adding product photos.
- Mobile navigation and accessible dialogs.

## Run
Open `index.html` in a browser, or publish the repository with GitHub Pages (Settings → Pages → Deploy from a branch → `main` → `/(root)`).

## Important demo limitations
This is a front-end demo. Cart, wishlist, locally added products, and demo order summaries are stored in the visitor's browser using localStorage. Checkout does **not** send an order to the shop, collect payments, or notify an owner. Customer name, phone number and address are not saved by the demo. The product-photo manager is not a secure admin system; uploaded images are stored only in the browser that added them and anyone who can open the site can access the local demo tool. A real shop needs a trusted backend, protected owner login, image storage, and an order-management workflow before accepting customer information.

Product photography is loaded from Unsplash image URLs and therefore requires an internet connection.
