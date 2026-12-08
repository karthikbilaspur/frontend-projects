/* GharKaKhana — static storefront interactions.
   Cart data is stored in this browser only. No payment or server connection is made. */
(() => {
  "use strict";

  const menuItems = [
    { id: "chicken-tikka", name: "Chicken Tikka Masala", description: "Marinated chicken in a rich, creamy tomato sauce.", price: 15.99, category: "mains", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=85", tag: "House favourite" },
    { id: "palak-paneer", name: "Palak Paneer", description: "Soft paneer folded through a gently spiced spinach sauce.", price: 14.99, category: "mains", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=85", tag: "Vegetarian" },
    { id: "samosas", name: "Samosas", description: "Crisp pastries filled with spiced potatoes and peas.", price: 8.99, category: "sides", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85", tag: "Perfect to share" },
    { id: "naan", name: "Naan Bread", description: "Soft, leavened flatbread with a buttery finish.", price: 4.99, category: "sides", image: "https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?auto=format&fit=crop&w=900&q=85", tag: "Freshly baked" },
    { id: "gulab-jamun", name: "Gulab Jamun", description: "Golden dumplings soaked in fragrant sweet syrup.", price: 6.99, category: "desserts", image: "https://images.unsplash.com/photo-1666190094762-2b3e9f7b5f4c?auto=format&fit=crop&w=900&q=85", tag: "Something sweet" }
  ];

  const $ = (selector, root = document) => root.querySelector(selector);
  const money = value => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
  const storageKey = "gharkakhana-cart-v1";
  let activeCategory = "all";
  let cart = readCart();
  let toastTimer;

  function readCart() {
    try {
      const value = JSON.parse(localStorage.getItem(storageKey) || "{}");
      return value && typeof value === "object" && !Array.isArray(value) ? value : {};
    } catch {
      return {};
    }
  }

  function saveCart() {
    try { localStorage.setItem(storageKey, JSON.stringify(cart)); }
    catch { showToast("Browser storage is unavailable. Your cart may not persist."); }
  }

  function renderMenu() {
    const query = ($("#menuSearch")?.value || "").trim().toLowerCase();
    const visible = menuItems.filter(item =>
      (activeCategory === "all" || item.category === activeCategory) &&
      `${item.name} ${item.description}`.toLowerCase().includes(query)
    );
    const grid = $("#menuGrid");
    if (!visible.length) {
      grid.innerHTML = '<div class="no-results"><b>No dishes found.</b><span>Try another search or category.</span></div>';
      return;
    }
    grid.innerHTML = visible.map(item => `
      <article class="menu-card">
        <div class="dish-image-wrap">
          <img class="dish-image" src="${item.image}" alt="${escapeHTML(item.name)}" loading="lazy" onerror="this.src='https://placehold.co/900x650/f0e8dc/315447?text=GharKaKhana';this.onerror=null">
          <span class="dish-tag">${escapeHTML(item.tag)}</span>
        </div>
        <div class="dish-info">
          <div class="dish-title-row"><h3>${escapeHTML(item.name)}</h3><b class="dish-price">${money(item.price)}</b></div>
          <p>${escapeHTML(item.description)}</p>
          <button class="add-button" data-add="${item.id}" type="button" aria-label="Add ${escapeHTML(item.name)} to cart">Add to cart <span>+</span></button>
        </div>
      </article>`).join("");
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function cartEntries() {
    return Object.entries(cart).map(([id, quantity]) => {
      const item = menuItems.find(product => product.id === id);
      return item && Number.isInteger(quantity) && quantity > 0 ? { ...item, quantity } : null;
    }).filter(Boolean);
  }

  function renderCart() {
    const entries = cartEntries();
    const count = entries.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = entries.reduce((sum, item) => sum + item.price * item.quantity, 0);
    $("#cartCount").textContent = count;
    $("#cartItems").innerHTML = entries.map(item => `
      <div class="cart-line">
        <img src="${item.image}" alt="">
        <div class="cart-line-info"><b>${escapeHTML(item.name)}</b><small>${money(item.price)} each</small>
          <div class="quantity-control"><button data-qty="${item.id}" data-change="-1" aria-label="Decrease ${escapeHTML(item.name)} quantity">−</button><span>${item.quantity}</span><button data-qty="${item.id}" data-change="1" aria-label="Increase ${escapeHTML(item.name)} quantity">+</button></div>
        </div>
        <b class="line-total">${money(item.price * item.quantity)}</b>
      </div>`).join("");
    $("#cartEmpty").hidden = entries.length > 0;
    $("#cartSummary").hidden = entries.length === 0;
    $("#cartSubtotal").textContent = money(subtotal);
  }

  function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    saveCart(); renderCart(); showToast("Added to your cart");
  }

  function changeQuantity(id, change) {
    cart[id] = (cart[id] || 0) + change;
    if (cart[id] <= 0) delete cart[id];
    saveCart(); renderCart();
  }

  function openCart() {
    $("#cartDrawer").classList.add("is-open");
    $("#cartDrawer").setAttribute("aria-hidden", "false");
    $("#drawerBackdrop").hidden = false;
    document.body.classList.add("drawer-open");
    $("#cartClose").focus();
  }

  function closeCart() {
    $("#cartDrawer").classList.remove("is-open");
    $("#cartDrawer").setAttribute("aria-hidden", "true");
    $("#drawerBackdrop").hidden = true;
    document.body.classList.remove("drawer-open");
    $("#cartOpen").focus();
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  $("#categoryFilters").addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    $("#categoryFilters").querySelectorAll("button").forEach(chip => chip.classList.toggle("active", chip === button));
    renderMenu();
  });
  $("#menuSearch").addEventListener("input", renderMenu);
  $("#menuGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-add]");
    if (button) addToCart(button.dataset.add);
  });
  $("#cartItems").addEventListener("click", event => {
    const button = event.target.closest("[data-qty]");
    if (button) changeQuantity(button.dataset.qty, Number(button.dataset.change));
  });
  $("#cartOpen").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  $("#drawerBackdrop").addEventListener("click", closeCart);
  $("#continueShopping").addEventListener("click", () => { closeCart(); $("#menu").scrollIntoView({ behavior: "smooth" }); });
  $("#checkoutButton").addEventListener("click", () => showToast("Demo storefront: checkout and payment are not connected."));
  document.addEventListener("keydown", event => { if (event.key === "Escape" && $("#cartDrawer").classList.contains("is-open")) closeCart(); });

  $("#menuToggle").addEventListener("click", () => {
    const expanded = $("#menuToggle").getAttribute("aria-expanded") === "true";
    $("#menuToggle").setAttribute("aria-expanded", String(!expanded));
    $("#primaryNav").classList.toggle("nav-open", !expanded);
  });
  $("#primaryNav").addEventListener("click", event => {
    if (event.target.closest("a")) {
      $("#primaryNav").classList.remove("nav-open");
      $("#menuToggle").setAttribute("aria-expanded", "false");
    }
  });

  $("#contactForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    const status = $("#formStatus");
    if (!form.reportValidity()) return;
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    if (!name || !email || !message) {
      status.textContent = "Please complete all fields.";
      status.classList.add("error");
      return;
    }
    status.textContent = "Thanks! This static demo does not send messages. Connect a backend or form service to receive enquiries.";
    status.classList.remove("error");
    form.reset();
  });

  $("#year").textContent = new Date().getFullYear();
  renderMenu();
  renderCart();
})();
