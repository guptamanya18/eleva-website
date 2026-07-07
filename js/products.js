/* =========================================================
   ELEVA — PRODUCT DATA
   ---------------------------------------------------------
   This is the ONLY file you need to edit to change what
   shows up in the shop, once your real products arrive.

   HOW TO ADD / EDIT A PRODUCT
   1. Copy one of the objects below (between { and }).
   2. Change the text fields (name, price, description...).
   3. Change "image" to point at your real photo, e.g.
        image: "images/products/my-photo.jpg"
      Put the actual photo file inside the images/products
      folder first, then reference it here by filename.
   4. Save the file. Refresh the website — done!
      (No coding needed beyond editing this list.)
   ========================================================= */

const ELEVA_COLLECTIONS = [
  {
    id: "essentials",
    name: "Essentials",
    tagline: "The everyday foundation. Clean lines, honest fabric, nothing you don't need.",
    image: "images/products/collection-essentials.svg"
  },
  {
    id: "elevated-basics",
    name: "Elevated Basics",
    tagline: "Wardrobe staples, refined. Familiar shapes cut with a little more intention.",
    image: "images/products/collection-elevated-basics.svg"
  },
  {
    id: "statement-layers",
    name: "Statement Layers",
    tagline: "For the days you want to be noticed. Structured outerwear, considered detail.",
    image: "images/products/collection-statement-layers.svg"
  },
  {
    id: "weekend-edit",
    name: "Weekend Edit",
    tagline: "Off-duty essentials built for comfort without losing shape.",
    image: "images/products/collection-weekend-edit.svg"
  }
];

const ELEVA_PRODUCTS = [
  {
    id: "essential-drape-shirt",
    name: "Essential Drape Shirt",
    category: "Shirts",
    collection: "essentials",
    price: 1299,
    compareAt: 1599,
    badge: "New",
    image: "images/products/essential-drape-shirt.svg",
    images: ["images/products/essential-drape-shirt.svg"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Stone", "Black"],
    description: "A relaxed, drape-forward shirt cut from breathable cotton poplin. Built as an everyday layer that moves with you, not against you.",
    details: [
      "100% breathable cotton poplin",
      "Relaxed fit, dropped shoulder",
      "Mother-of-pearl style buttons",
      "Pre-washed to reduce shrinkage"
    ]
  },
  {
    id: "elevate-oversized-tee",
    name: "Elevate Oversized Tee",
    category: "T-Shirts",
    collection: "essentials",
    price: 799,
    compareAt: 999,
    badge: "Bestseller",
    image: "images/products/elevate-oversized-tee.svg",
    images: ["images/products/elevate-oversized-tee.svg"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Ivory", "Charcoal", "Clay"],
    description: "Our signature oversized tee in heavyweight 220 GSM cotton. Structured enough to hold its shape, soft enough to live in.",
    details: [
      "220 GSM combed cotton",
      "Oversized, boxy fit",
      "Reinforced collar stitching",
      "Garment-washed for softness"
    ]
  },
  {
    id: "minimal-utility-jacket",
    name: "Minimal Utility Jacket",
    category: "Jackets",
    collection: "statement-layers",
    price: 2799,
    compareAt: 3499,
    badge: "New",
    image: "images/products/minimal-utility-jacket.svg",
    images: ["images/products/minimal-utility-jacket.svg"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Olive", "Black"],
    description: "A stripped-back utility jacket with clean seams and functional pockets. Layers over everything, says nothing it doesn't need to.",
    details: [
      "Cotton-blend twill shell",
      "Four functional pockets",
      "Relaxed, boxy silhouette",
      "YKK-style zip closure"
    ]
  },
  {
    id: "second-skin-tee",
    name: "Second Skin Tee",
    category: "T-Shirts",
    collection: "elevated-basics",
    price: 699,
    compareAt: 899,
    badge: "Sale",
    image: "images/products/second-skin-tee.svg",
    images: ["images/products/second-skin-tee.svg"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Black", "Sand"],
    description: "A closer-fitting tee in a lightweight cotton-modal blend. The one you reach for under a shirt, a jacket, or on its own.",
    details: [
      "Cotton-modal blend for stretch",
      "Slim, close fit",
      "Tagless neck label",
      "Colour-fast dye process"
    ]
  },
  {
    id: "tailored-wide-pant",
    name: "Tailored Wide Pant",
    category: "Trousers",
    collection: "elevated-basics",
    price: 1899,
    compareAt: 2299,
    badge: "New",
    image: "images/products/tailored-wide-pant.svg",
    images: ["images/products/tailored-wide-pant.svg"],
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Stone", "Black"],
    description: "Wide-leg tailoring with a soft drape and a comfortable mid-rise waist. Sharp enough for the office, easy enough for everything else.",
    details: [
      "Mid-rise, wide-leg cut",
      "Soft-structure twill fabric",
      "Side pockets + back welt pocket",
      "Belt-loop waistband"
    ]
  },
  {
    id: "core-crewneck",
    name: "Core Crewneck",
    category: "Sweatshirts",
    collection: "weekend-edit",
    price: 1499,
    compareAt: 1799,
    badge: "Bestseller",
    image: "images/products/core-crewneck.svg",
    images: ["images/products/core-crewneck.svg"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Charcoal", "Ivory", "Clay"],
    description: "A brushed-fleece crewneck built for cooler days. Substantial weight, relaxed body, ribbed cuffs that keep their shape.",
    details: [
      "320 GSM brushed fleece",
      "Ribbed cuffs and hem",
      "Relaxed, dropped-shoulder fit",
      "Double-stitched seams"
    ]
  },
  {
    id: "everyday-linen-shirt",
    name: "Everyday Linen Shirt",
    category: "Shirts",
    collection: "weekend-edit",
    price: 1699,
    compareAt: 1999,
    badge: "New",
    image: "images/products/everyday-linen-shirt.svg",
    images: ["images/products/everyday-linen-shirt.svg"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Ivory", "Olive"],
    description: "A linen-blend shirt that breathes in the heat and softens with every wash. Built for slow weekends and long afternoons.",
    details: [
      "Linen-cotton blend",
      "Relaxed, breathable fit",
      "Single chest pocket",
      "Naturally textured finish"
    ]
  },
  {
    id: "layered-zip-hoodie",
    name: "Layered Zip Hoodie",
    category: "Hoodies",
    collection: "statement-layers",
    price: 1999,
    compareAt: 2499,
    badge: "Sale",
    image: "images/products/layered-zip-hoodie.svg",
    images: ["images/products/layered-zip-hoodie.svg"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Stone"],
    description: "A full-zip hoodie with a heavyweight hand-feel and a fit that layers cleanly under a jacket or on its own.",
    details: [
      "340 GSM cotton fleece",
      "Full-length zip closure",
      "Lined hood, kangaroo pocket",
      "Relaxed unisex fit"
    ]
  },
  {
    id: "relaxed-denim-jacket",
    name: "Relaxed Denim Jacket",
    category: "Jackets",
    collection: "statement-layers",
    price: 2499,
    compareAt: 2999,
    badge: "New",
    image: "images/products/relaxed-denim-jacket.svg",
    images: ["images/products/relaxed-denim-jacket.svg"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Indigo", "Black Wash"],
    description: "A classic denim jacket, re-cut with a boxier body and softer shoulder. Rigid enough to break in, soft enough to wear day one.",
    details: [
      "Mid-weight rigid denim",
      "Boxy, relaxed fit",
      "Corozo-style buttons",
      "Fades naturally with wear"
    ]
  },
  {
    id: "weekend-cargo-pant",
    name: "Weekend Cargo Pant",
    category: "Trousers",
    collection: "weekend-edit",
    price: 1799,
    compareAt: 2199,
    badge: "Sale",
    image: "images/products/weekend-cargo-pant.svg",
    images: ["images/products/weekend-cargo-pant.svg"],
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Olive", "Stone", "Black"],
    description: "Utility cargo pants with a tapered leg and reinforced pockets. Built for movement, styled for everything else.",
    details: [
      "Cotton ripstop fabric",
      "Tapered leg, elastic waistband",
      "Six-pocket utility layout",
      "Reinforced knee stitching"
    ]
  },
  {
    id: "signature-polo",
    name: "Signature Polo",
    category: "Polos",
    collection: "elevated-basics",
    price: 999,
    compareAt: 1249,
    badge: "New",
    image: "images/products/signature-polo.svg",
    images: ["images/products/signature-polo.svg"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Ivory", "Charcoal", "Olive"],
    description: "A pique-knit polo with a slightly boxier body and clean placket. Smart-casual, without trying too hard.",
    details: [
      "Cotton pique knit",
      "Boxy, relaxed fit",
      "Two-button placket",
      "Ribbed collar and cuffs"
    ]
  },
  {
    id: "stone-washed-tee",
    name: "Stone Washed Tee",
    category: "T-Shirts",
    collection: "essentials",
    price: 749,
    compareAt: 949,
    badge: "Sale",
    image: "images/products/stone-washed-tee.svg",
    images: ["images/products/stone-washed-tee.svg"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Stone", "Faded Black"],
    description: "Garment-dyed and stone-washed for a broken-in feel from the very first wear. A quiet, textured everyday tee.",
    details: [
      "Garment-dyed heavyweight cotton",
      "Stone-washed for softness",
      "Relaxed, straight-hem fit",
      "Slightly irregular dye for character"
    ]
  }
];

/* Helper used across pages — do not need to edit this. */
function elevaGetProductById(id){
  return ELEVA_PRODUCTS.find(p => p.id === id);
}
function elevaGetCollectionById(id){
  return ELEVA_COLLECTIONS.find(c => c.id === id);
}
