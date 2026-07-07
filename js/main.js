/* =========================================================
   ELEVA — shared site behaviour
   Runs on every page. Each block checks whether the
   relevant element exists before doing anything, so this
   one file safely powers all pages.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Mobile nav toggle ---------- */
  const burger = document.querySelector(".burger");
  const mobileNav = document.querySelector(".mobile-nav");
  if (burger && mobileNav) {
    burger.addEventListener("click", () => {
      mobileNav.classList.toggle("open");
    });
    mobileNav.querySelectorAll("a").forEach(a =>
      a.addEventListener("click", () => mobileNav.classList.remove("open"))
    );
  }

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("in"));
  }

  /* ---------- Toast helper ---------- */
  window.elevaToast = function (message) {
    let toast = document.querySelector(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(window.__elevaToastTimer);
    window.__elevaToastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  };

  /* ---------- Product card template ---------- */
  function productCardHTML(p) {
    const saleBadge = p.compareAt && p.compareAt > p.price ? "sale" : "";
    const badgeClass = p.badge === "Sale" ? "badge sale" : "badge";
    return `
      <a class="product-card reveal in" href="product.html?id=${p.id}">
        <div class="product-media">
          ${p.badge ? `<span class="${badgeClass}">${p.badge}</span>` : ""}
          <img src="${p.image}" alt="${p.name}" loading="lazy">
        </div>
        <div class="product-info">
          <span class="cat">${p.category}</span>
          <h3>${p.name}</h3>
          <div class="price-row">
            <span class="price">₹${p.price.toLocaleString("en-IN")}</span>
            ${p.compareAt ? `<span class="price was">₹${p.compareAt.toLocaleString("en-IN")}</span>` : ""}
          </div>
        </div>
      </a>`;
  }
  window.elevaProductCardHTML = productCardHTML;

  /* ---------- Homepage: new arrivals ---------- */
  const newArrivalsGrid = document.getElementById("new-arrivals-grid");
  if (newArrivalsGrid && typeof ELEVA_PRODUCTS !== "undefined") {
    const items = ELEVA_PRODUCTS.slice(0, 8);
    newArrivalsGrid.innerHTML = items.map(productCardHTML).join("");
  }

  /* ---------- Homepage: collections ---------- */
  const collectionsGrid = document.getElementById("collections-grid");
  if (collectionsGrid && typeof ELEVA_COLLECTIONS !== "undefined") {
    collectionsGrid.innerHTML = ELEVA_COLLECTIONS.map(c => `
      <a class="collection-card reveal in" href="shop.html?collection=${c.id}">
        <img src="${c.image}" alt="${c.name}" loading="lazy">
        <div class="collection-overlay">
          <h3>${c.name}</h3>
          <p>${c.tagline}</p>
        </div>
      </a>
    `).join("");
  }

  /* ---------- Shop page ---------- */
  const shopGrid = document.getElementById("shop-grid");
  if (shopGrid && typeof ELEVA_PRODUCTS !== "undefined") {
    const params = new URLSearchParams(window.location.search);
    let activeFilter = params.get("collection") || "all";

    const chipsRow = document.getElementById("filter-row");

    function renderGrid(filter) {
      const list = filter === "all"
        ? ELEVA_PRODUCTS
        : ELEVA_PRODUCTS.filter(p => p.collection === filter);

      shopGrid.innerHTML = list.length
        ? list.map(productCardHTML).join("")
        : `<div class="empty-state">No products in this collection yet — check back soon.</div>`;
    }

    if (chipsRow) {
      chipsRow.querySelectorAll(".filter-chip").forEach(chip => {
        if (chip.dataset.filter === activeFilter) chip.classList.add("active");
        chip.addEventListener("click", () => {
          chipsRow.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
          chip.classList.add("active");
          activeFilter = chip.dataset.filter;
          renderGrid(activeFilter);
          const url = new URL(window.location);
          if (activeFilter === "all") url.searchParams.delete("collection");
          else url.searchParams.set("collection", activeFilter);
          window.history.replaceState({}, "", url);
        });
      });
    }

    renderGrid(activeFilter);
  }

  /* ---------- Product detail page ---------- */
  const pdRoot = document.getElementById("pd-root");
  if (pdRoot && typeof ELEVA_PRODUCTS !== "undefined") {
    const params = new URLSearchParams(window.location.search);
    const product = elevaGetProductById(params.get("id"));

    if (!product) {
      pdRoot.innerHTML = `<div class="empty-state">
        <h2>Product not found</h2>
        <p>It may have sold out or the link is incorrect.</p>
        <a class="btn btn-dark" href="shop.html" style="margin-top:20px;">Back to Shop</a>
      </div>`;
    } else {
      document.title = `${product.name} — ELEVA`;
      let selectedSize = product.sizes[0];
      let selectedColor = product.colors[0];

      pdRoot.innerHTML = `
        <div class="pd-grid">
          <div class="pd-media reveal in">
            <img src="${product.image}" alt="${product.name}">
          </div>
          <div class="pd-info reveal in">
            <span class="cat">${product.category}</span>
            <h1>${product.name}</h1>
            <div class="pd-price">
              <span>₹${product.price.toLocaleString("en-IN")}</span>
              ${product.compareAt ? `<span class="was">₹${product.compareAt.toLocaleString("en-IN")}</span>` : ""}
            </div>
            <p class="pd-desc">${product.description}</p>

            <div class="option-group">
              <span class="option-label">Color</span>
              <div class="swatches" id="color-swatches">
                ${product.colors.map((c, i) => `<button class="swatch${i===0?" selected":""}" data-color="${c}">${c}</button>`).join("")}
              </div>
            </div>

            <div class="option-group">
              <span class="option-label">Size</span>
              <div class="swatches" id="size-swatches">
                ${product.sizes.map((s, i) => `<button class="swatch${i===0?" selected":""}" data-size="${s}">${s}</button>`).join("")}
              </div>
            </div>

            <div class="pd-notify">
              <button class="btn btn-dark btn-full" id="notify-btn">Notify Me When It Drops</button>
              <p>Products are on their way to us. Pop in your details and we'll message you the second this piece is live and ready to ship.</p>
            </div>

            <div class="pd-meta">
              <details open>
                <summary>Details &amp; Fabric</summary>
                <div class="content">
                  <ul>${product.details.map(d => `<li>${d}</li>`).join("")}</ul>
                </div>
              </details>
              <details>
                <summary>Size &amp; Fit</summary>
                <div class="content">True to size with a relaxed fit. See our <a href="policies.html#shipping" style="text-decoration:underline;">size guide</a> for full measurements.</div>
              </details>
              <details>
                <summary>Shipping &amp; Returns</summary>
                <div class="content">Free shipping pan-India on prepaid orders. See our <a href="policies.html#shipping">Shipping</a> and <a href="policies.html#returns">Returns</a> policy.</div>
              </details>
            </div>
          </div>
        </div>
      `;

      document.getElementById("color-swatches").addEventListener("click", (e) => {
        if (!e.target.matches(".swatch")) return;
        document.querySelectorAll("#color-swatches .swatch").forEach(s => s.classList.remove("selected"));
        e.target.classList.add("selected");
        selectedColor = e.target.dataset.color;
      });
      document.getElementById("size-swatches").addEventListener("click", (e) => {
        if (!e.target.matches(".swatch")) return;
        document.querySelectorAll("#size-swatches .swatch").forEach(s => s.classList.remove("selected"));
        e.target.classList.add("selected");
        selectedSize = e.target.dataset.size;
      });
      document.getElementById("notify-btn").addEventListener("click", () => {
        elevaToast(`We'll notify you for ${product.name} — ${selectedColor}, ${selectedSize}`);
      });

      /* related products */
      const relatedGrid = document.getElementById("related-grid");
      if (relatedGrid) {
        const related = ELEVA_PRODUCTS.filter(p => p.collection === product.collection && p.id !== product.id).slice(0, 4);
        relatedGrid.innerHTML = related.length
          ? related.map(productCardHTML).join("")
          : `<div class="empty-state">More pieces from this collection coming soon.</div>`;
      }
    }
  }

  /* ---------- Newsletter / waitlist forms (Formspree-ready) ---------- */
  document.querySelectorAll("form[data-eleva-form]").forEach(form => {
    form.addEventListener("submit", async (e) => {
      const action = form.getAttribute("action") || "";
      if (action.includes("YOUR_FORM_ID")) {
        // Formspree not yet configured — simulate success so the site is testable locally.
        e.preventDefault();
        elevaToast("Thanks! (Connect Formspree in this form to receive real submissions.)");
        form.reset();
        return;
      }
      // If configured, let it submit via fetch so we can show our own toast instead of redirecting.
      e.preventDefault();
      try {
        const data = new FormData(form);
        const res = await fetch(action, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (res.ok) {
          elevaToast("Thanks — we've got your details!");
          form.reset();
        } else {
          elevaToast("Something went wrong. Please try again.");
        }
      } catch (err) {
        elevaToast("Something went wrong. Please try again.");
      }
    });
  });

  /* ---------- Policy tabs ---------- */
  const policyTabs = document.querySelectorAll(".policy-tab");
  if (policyTabs.length) {
    function activatePanel(id) {
      document.querySelectorAll(".policy-panel").forEach(p => p.classList.toggle("active", p.id === id));
      policyTabs.forEach(t => t.classList.toggle("active", t.dataset.target === id));
    }
    policyTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        activatePanel(tab.dataset.target);
        window.history.replaceState({}, "", `#${tab.dataset.target}`);
      });
    });
    const hash = window.location.hash.replace("#", "");
    activatePanel(hash && document.getElementById(hash) ? hash : policyTabs[0].dataset.target);
  }
});
