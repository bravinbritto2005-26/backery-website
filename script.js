/**
 * LA FARINE — BAKERY WEBSITE
 * script.js — All interactive features
 */

/* ============================================================
   DATA: PRODUCTS, MENU ITEMS, REVIEWS
   ============================================================ */

const WHATSAPP_NUMBER = "919999999999"; // Replace with your number

const products = [
  {
    id: 1,
    name: "Belgian Chocolate Dream",
    desc: "Rich layered cake with authentic Belgian dark chocolate ganache.",
    price: 1200,
    badge: "bestseller",
    category: "cakes",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80",
  },
  {
    id: 2,
    name: "Strawberry Cloud Cake",
    desc: "Light chiffon layers with fresh strawberry cream and fruit compote.",
    price: 950,
    badge: "new",
    category: "cakes",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&q=80",
  },
  {
    id: 3,
    name: "Butter Croissant",
    desc: "Flaky, golden French croissants made with 84% European butter.",
    price: 120,
    badge: null,
    category: "pastries",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=80",
  },
  {
    id: 4,
    name: "Red Velvet Tiers",
    desc: "Classic red velvet with velvety cream cheese frosting, 2-tier.",
    price: 1800,
    badge: "bestseller",
    category: "cakes",
    image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=500&q=80",
  },
  {
    id: 5,
    name: "Sourdough Loaf",
    desc: "Long-fermented artisan sourdough with a golden crust.",
    price: 280,
    badge: null,
    category: "breads",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80",
  },
  {
    id: 6,
    name: "French Macaron Box",
    desc: "Assorted box of 12 delicate French macarons in seasonal flavors.",
    price: 680,
    badge: "new",
    category: "pastries",
    image: "https://images.unsplash.com/photo-1558326567-98ae2405596b?w=500&q=80",
  },
  {
    id: 7,
    name: "Vanilla Cupcake Dozen",
    desc: "Fluffy vanilla cupcakes with swirled Swiss meringue buttercream.",
    price: 540,
    badge: null,
    category: "cakes",
    image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500&q=80",
  },
  {
    id: 8,
    name: "Cinnamon Danish",
    desc: "Spiral pastry glazed with cinnamon-caramel and toasted almonds.",
    price: 160,
    badge: null,
    category: "pastries",
    image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=500&q=80",
  },
];

const menuItems = [
  // Cakes
  { id: 101, name: "Mango Mousse Cake", desc: "Tropical mango mousse layered on vanilla sponge.", price: 880, category: "cakes", image: "https://images.unsplash.com/photo-1587668178277-295251f900ce?w=400&q=80" },
  { id: 102, name: "Opera Cake", desc: "Classic French opera with espresso buttercream.", price: 1100, category: "cakes", image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=400&q=80" },
  { id: 103, name: "Lemon Drizzle", desc: "Zingy lemon sponge with a crisp sugar glaze.", price: 780, category: "cakes", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80" },
  // Pastries
  { id: 201, name: "Pain au Chocolat", desc: "Dark chocolate encased in buttery laminated dough.", price: 140, category: "pastries", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80" },
  { id: 202, name: "Almond Tart", desc: "Crisp shortcrust shell with fragrant frangipane.", price: 240, category: "pastries", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&q=80" },
  { id: 203, name: "Eclair Trio", desc: "Three classic chocolate éclairs with custard cream.", price: 320, category: "pastries", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&q=80" },
  // Breads
  { id: 301, name: "Rosemary Focaccia", desc: "Italian-style with olive oil and rosemary crust.", price: 320, category: "breads", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80" },
  { id: 302, name: "Multigrain Loaf", desc: "Dense, nutritious loaf with sunflower and flax seeds.", price: 260, category: "breads", image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=400&q=80" },
  { id: 303, name: "Brioche Buns", desc: "Buttery, egg-rich soft buns, perfect for gifting.", price: 180, category: "breads", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80" },
  // Drinks
  { id: 401, name: "Spiced Chai Latte", desc: "Warm masala chai with steamed milk and cinnamon.", price: 90, category: "drinks", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80" },
  { id: 402, name: "Iced Mocha", desc: "Espresso blended with chocolate sauce over ice.", price: 120, category: "drinks", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80" },
  { id: 403, name: "Fresh Lemonade", desc: "Hand-squeezed lemon with mint and a hint of rose.", price: 80, category: "drinks", image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=80" },
];

const reviews = [
  { name: "Priya Sharma", date: "March 2025", stars: 5, text: "Ordered a custom birthday cake and it was absolutely breathtaking! The flavours were incredible and everyone kept asking where it was from. Will order again for sure.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80" },
  { name: "Arjun Mehta", date: "January 2025", stars: 5, text: "The sourdough loaf is the real deal — crispy crust, chewy interior, brilliant tang. I've tried many bakeries in Chennai and nothing comes close to La Farine.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" },
  { name: "Kavya Nair", date: "February 2025", stars: 5, text: "Placed an order through WhatsApp and it was seamless. The red velvet cake arrived perfectly decorated and tasted divine. The message on the cake was written beautifully!", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80" },
  { name: "Rohan Das", date: "April 2025", stars: 5, text: "Their French macarons are on par with what you'd find in Paris. Delicate, perfectly chewy, and the flavours are so thoughtfully crafted. A true gem in Chennai.", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80" },
  { name: "Sneha Iyer", date: "March 2025", stars: 5, text: "The customization options on the website are genius! I could choose everything down to the add-ons. The cake was exactly what I imagined. Highly recommend!", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80" },
  { name: "Vikram Pillai", date: "May 2025", stars: 5, text: "Anniversary cake for my wife — she cried happy tears! The attention to detail and the sheer quality of ingredients is evident in every single bite. Thank you La Farine.", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80" },
];

/* ============================================================
   ADDON PRICING
   ============================================================ */
const addonPrices = {
  "Extra Cream": 50,
  "Chocolate Topping": 80,
  "Message on Cake": 30,
  "Candles & Decor": 60,
};

/* ============================================================
   STATE
   ============================================================ */
let currentProduct = null;
let quantity = 1;
let activeTab = "all";

/* ============================================================
   DOM READY
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide icons
  if (window.lucide) lucide.createIcons();

  // Render sections
  renderProducts();
  renderMenuGrid("all");
  renderReviews();

  // Event listeners
  initNavbar();
  initHamburger();
  initModal();
  initQtyButtons();
  initMenuTabs();
  initOrderForm();
  initContactForm();
  initScrollReveal();
  initPriceUpdater();

  // Re-init icons after dynamic render
  if (window.lucide) lucide.createIcons();
});

/* ============================================================
   RENDER: PRODUCT CARDS
   ============================================================ */
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  grid.innerHTML = products.map((p, i) => `
    <div class="product-card reveal" style="animation-delay:${i * 0.1}s">
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        ${p.badge ? `<span class="product-badge ${p.badge}">${p.badge}</span>` : ""}
      </div>
      <div class="product-info">
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-footer">
          <div class="product-price">
            ₹${p.price.toLocaleString("en-IN")}
            <small> / piece</small>
          </div>
          <button class="customize-btn" onclick="openModal(${p.id})">
            Customize & Order
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

/* ============================================================
   RENDER: MENU GRID
   ============================================================ */
function renderMenuGrid(category) {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;

  // Filter items
  const items = category === "all"
    ? menuItems
    : menuItems.filter(m => m.category === category);

  // Animate out
  grid.style.opacity = "0";
  grid.style.transform = "translateY(12px)";

  setTimeout(() => {
    grid.innerHTML = items.map((item, i) => `
      <div class="menu-item reveal" style="animation-delay:${i * 0.06}s">
        <div class="menu-item-img">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
        </div>
        <div class="menu-item-body">
          <h4 class="menu-item-name">${item.name}</h4>
          <p class="menu-item-desc">${item.desc}</p>
          <div class="menu-item-footer">
            <span class="menu-item-price">₹${item.price}</span>
            <button class="menu-item-order" onclick="openModalFromMenu('${item.name}', ${item.price}, '${item.image}')">
              Order
            </button>
          </div>
        </div>
      </div>
    `).join("");

    // Animate in
    grid.style.transition = "opacity 0.4s ease, transform 0.4s ease";
    grid.style.opacity = "1";
    grid.style.transform = "translateY(0)";

    // Reveal + re-init icons
    initScrollReveal();
    if (window.lucide) lucide.createIcons();
  }, 180);
}

/* ============================================================
   RENDER: REVIEWS
   ============================================================ */
function renderReviews() {
  const grid = document.getElementById("reviewsGrid");
  if (!grid) return;

  grid.innerHTML = reviews.map((r, i) => `
    <div class="review-card reveal" style="animation-delay:${i * 0.1}s">
      <div class="review-stars">${"★".repeat(r.stars)}</div>
      <p class="review-text">"${r.text}"</p>
      <div class="review-author">
        <img src="${r.avatar}" alt="${r.name}" class="review-avatar" loading="lazy" />
        <div>
          <p class="review-name">${r.name}</p>
          <p class="review-date">${r.date}</p>
        </div>
      </div>
    </div>
  `).join("");
}

/* ============================================================
   NAVBAR: SCROLL EFFECT + ACTIVE LINK
   ============================================================ */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const links = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  // Scroll-based active section highlighting
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          links.forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach(section => observer.observe(section));

  // Sticky navbar shadow
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  });

  // Smooth scroll for nav links (close mobile menu too)
  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth" });
      // Close mobile menu
      closeMobileMenu();
    });
  });
}

/* ============================================================
   HAMBURGER MENU
   ============================================================ */
function initHamburger() {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  hamburger.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);
  });

  // Close on outside click
  document.addEventListener("click", (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      closeMobileMenu();
    }
  });
}

function closeMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  navLinks.classList.remove("open");
  hamburger.classList.remove("open");
  hamburger.setAttribute("aria-expanded", false);
}

/* ============================================================
   MENU TABS
   ============================================================ */
function initMenuTabs() {
  const tabs = document.querySelectorAll(".menu-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      activeTab = tab.dataset.category;
      renderMenuGrid(activeTab);
    });
  });
}

/* ============================================================
   QUANTITY BUTTONS
   ============================================================ */
function initQtyButtons() {
  document.getElementById("qtyMinus").addEventListener("click", () => {
    if (quantity > 1) {
      quantity--;
      document.getElementById("qtyValue").textContent = quantity;
      updateEstimatedPrice();
    }
  });

  document.getElementById("qtyPlus").addEventListener("click", () => {
    if (quantity < 20) {
      quantity++;
      document.getElementById("qtyValue").textContent = quantity;
      updateEstimatedPrice();
    }
  });
}

/* ============================================================
   MODAL: OPEN / CLOSE
   ============================================================ */
function initModal() {
  const overlay = document.getElementById("modalOverlay");
  const closeBtn = document.getElementById("modalClose");

  // Close on overlay click
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });

  // Close button
  closeBtn.addEventListener("click", closeModal);

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Show/hide message-on-cake field
  document.getElementById("msgOnCakeCheck").addEventListener("change", (e) => {
    const group = document.getElementById("cakeMessageGroup");
    group.style.display = e.target.checked ? "block" : "none";
  });
}

/**
 * Open modal from a featured product card
 * @param {number} productId
 */
function openModal(productId) {
  currentProduct = products.find(p => p.id === productId);
  if (!currentProduct) return;
  populateModal(currentProduct.name, currentProduct.price, currentProduct.image);
}

/**
 * Open modal from menu grid (no full product object)
 */
function openModalFromMenu(name, price, image) {
  currentProduct = { name, price, image };
  populateModal(name, price, image);
}

/**
 * Populate and show the modal
 */
function populateModal(name, price, image) {
  // Reset quantity
  quantity = 1;
  document.getElementById("qtyValue").textContent = 1;

  // Set product info
  document.getElementById("modalTitle").textContent = "Customize Your Order";
  document.getElementById("modalProductName").textContent = name;
  document.getElementById("modalProductPrice").textContent = `Starting from ₹${price.toLocaleString("en-IN")}`;
  document.getElementById("modalProductImg").src = image;
  document.getElementById("modalProductImg").alt = name;

  // Reset form fields
  document.getElementById("orderForm").reset();
  document.getElementById("cakeMessageGroup").style.display = "none";

  // Default radio selections
  const sizeRadios = document.querySelectorAll("input[name='size']");
  sizeRadios.forEach(r => { r.checked = r.value === "Medium"; });
  const flavorRadios = document.querySelectorAll("input[name='flavor']");
  flavorRadios.forEach(r => { r.checked = r.value === "Chocolate"; });

  // Update price
  updateEstimatedPrice();

  // Show overlay
  document.getElementById("modalOverlay").classList.add("active");
  document.body.style.overflow = "hidden";

  // Re-init icons inside modal
  if (window.lucide) lucide.createIcons();
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("active");
  document.body.style.overflow = "";
}

/* ============================================================
   PRICE UPDATER
   ============================================================ */
function initPriceUpdater() {
  // Listen to all form changes inside modal
  document.getElementById("orderForm").addEventListener("change", updateEstimatedPrice);
}

function updateEstimatedPrice() {
  if (!currentProduct) return;

  let total = currentProduct.price * quantity;

  // Add-on costs
  const addonCheckboxes = document.querySelectorAll("input[name='addon']:checked");
  addonCheckboxes.forEach(cb => {
    total += (addonPrices[cb.value] || 0) * quantity;
  });

  document.getElementById("estimatedPrice").textContent =
    `₹${total.toLocaleString("en-IN")}`;
}

/* ============================================================
   ORDER FORM SUBMIT → WHATSAPP
   ============================================================ */
function initOrderForm() {
  document.getElementById("orderForm").addEventListener("submit", (e) => {
    e.preventDefault();

    if (!validateOrderForm()) return;

    // Gather selections
    const productName = currentProduct.name;
    const sizeEl = document.querySelector("input[name='size']:checked");
    const flavorEl = document.querySelector("input[name='flavor']:checked");
    const selectedSize = sizeEl ? sizeEl.value : "Medium";
    const selectedFlavor = flavorEl ? flavorEl.value : "Chocolate";

    const addonCheckboxes = document.querySelectorAll("input[name='addon']:checked");
    const addons = Array.from(addonCheckboxes).map(cb => cb.value);
    const addonText = addons.length > 0 ? addons.join(", ") : "None";

    const cakeMessage = document.getElementById("cakeMessage").value.trim() || "N/A";
    const custName = document.getElementById("custName").value.trim();
    const custPhone = document.getElementById("custPhone").value.trim();

    // Build WhatsApp message
    const message = [
      `🥐 *New Order — La Farine*`,
      ``,
      `🎂 *Product:* ${productName}`,
      `🔢 *Quantity:* ${quantity}`,
      `📏 *Size:* ${selectedSize}`,
      `🍫 *Flavor:* ${selectedFlavor}`,
      `✨ *Add-ons:* ${addonText}`,
      `💌 *Message on Cake:* ${cakeMessage}`,
      ``,
      `👤 *Customer Name:* ${custName}`,
      `📞 *Phone:* ${custPhone}`,
      ``,
      `Please confirm my order. Thank you! 😊`,
    ].join("\n");

    // Encode & open WhatsApp
    const encoded = encodeURIComponent(message);
    const waURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;

    closeModal();
    showToast("Redirecting to WhatsApp…");

    setTimeout(() => {
      window.open(waURL, "_blank");
    }, 600);
  });
}

/* ============================================================
   FORM VALIDATION
   ============================================================ */
function validateOrderForm() {
  let isValid = true;

  // Clear previous errors
  document.querySelectorAll(".error-msg").forEach(el => el.remove());
  document.querySelectorAll(".input-error").forEach(el => el.classList.remove("input-error"));

  const custName = document.getElementById("custName");
  const custPhone = document.getElementById("custPhone");

  if (!custName.value.trim()) {
    showFieldError(custName, "Please enter your name.");
    isValid = false;
  }

  if (!custPhone.value.trim()) {
    showFieldError(custPhone, "Please enter your phone number.");
    isValid = false;
  } else if (!/^[\d\s\+\-]{7,15}$/.test(custPhone.value.trim())) {
    showFieldError(custPhone, "Enter a valid phone number.");
    isValid = false;
  }

  // If "Message on Cake" is checked, validate the message field
  const msgCheck = document.getElementById("msgOnCakeCheck");
  const cakeMsg = document.getElementById("cakeMessage");
  if (msgCheck.checked && !cakeMsg.value.trim()) {
    showFieldError(cakeMsg, "Please enter the cake message.");
    isValid = false;
  }

  return isValid;
}

function showFieldError(inputEl, msg) {
  inputEl.classList.add("input-error");
  const err = document.createElement("p");
  err.className = "error-msg";
  err.textContent = msg;
  inputEl.parentNode.appendChild(err);
}

/* ============================================================
   CONTACT FORM
   ============================================================ */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    // Build a friendly WhatsApp message from contact form
    const name = document.getElementById("cName").value.trim();
    const email = document.getElementById("cEmail").value.trim();
    const msg = document.getElementById("cMsg").value.trim();

    if (!name || !email || !msg) {
      showToast("Please fill in all fields.");
      return;
    }

    const message = `Hi La Farine! 👋\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");

    showToast("Message sent! Redirecting to WhatsApp…");
    form.reset();
  });
}

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

/* ============================================================
   SCROLL REVEAL ANIMATION
   ============================================================ */
function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger based on index within parent
          const delay = entry.target.style.animationDelay || "0s";
          const delayMs = parseFloat(delay) * 1000;
          setTimeout(() => {
            entry.target.classList.add("visible");
          }, delayMs);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach(el => {
    if (!el.classList.contains("visible")) {
      observer.observe(el);
    }
  });
}

/* ============================================================
   NEWSLETTER (cosmetic confirmation)
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  const newsletterForms = document.querySelectorAll(".newsletter-form");
  newsletterForms.forEach(form => {
    const btn = form.querySelector("button");
    const input = form.querySelector("input");
    btn.addEventListener("click", () => {
      const email = input.value.trim();
      if (!email || !/\S+@\S+\.\S+/.test(email)) {
        showToast("Please enter a valid email.");
        return;
      }
      showToast("🎉 You're subscribed! Sweet deals coming your way.");
      input.value = "";
    });
  });
});
