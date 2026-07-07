# ELEVA — Website

A minimal, premium clothing brand website for **ELEVA**, inspired by the layout logic
of rigux.in but with fully original design, copy, and structure for ELEVA.

This is a **static site** — plain HTML, CSS and JavaScript. No installation,
no build step, no server required. You can open it, edit it, and deploy it
with nothing more than a text editor and a free hosting account.

## Folder structure

```
eleva-website/
├── index.html          Homepage
├── shop.html            All products + collection filter
├── product.html          Single product page (reads ?id=... from the URL)
├── about.html           Our Story
├── contact.html          Contact form
├── policies.html         Shipping / Returns / Privacy / Terms (tabbed)
├── css/
│   └── style.css        All site styling (colors, fonts, layout)
├── js/
│   ├── products.js       ⭐ EDIT THIS to add/change products & collections
│   └── main.js           Site behaviour (rendering, filters, forms) — you
│                          shouldn't need to touch this
└── images/
    ├── hero-placeholder.svg
    ├── story-placeholder.svg
    └── products/          Placeholder product photos — replace with real ones
```

## The only file you need to edit regularly

**`js/products.js`** — every product shown on the site (name, price, sizes,
colors, description, and image) lives in this one file as a list. To add a
real product photo:

1. Drop your photo file into `images/products/` (e.g. `tee-front.jpg`).
2. Open `js/products.js`, find the matching product, and change:
   ```js
   image: "images/products/essential-drape-shirt.svg"
   ```
   to
   ```js
   image: "images/products/tee-front.jpg"
   ```
3. Save. Refresh the page — the new photo appears everywhere that product
   is shown (home, shop, product page).

See the full step-by-step guide (testing + deployment) provided separately.
