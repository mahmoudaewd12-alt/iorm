/* ============================================================
   AURUM — Restaurant JavaScript
   script.js
   ============================================================ */

/* ============================================================
   SECTION 1: DUMMY DATA
   ============================================================ */

const DUMMY_PRODUCTS = [
  { id: 1, name: "Saffron Arabica", description: "Single-origin Ethiopian arabica with hand-picked saffron threads and cardamom.", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600", price: 120, discountPrice: 0, category: "hot-drinks", rating: 4.9 },
  { id: 2, name: "Royal Oud Espresso", description: "A bold double espresso infused with the subtle essence of oud and black rose.", image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?w=600", price: 95, discountPrice: 0, category: "hot-drinks", rating: 4.7 },
  { id: 3, name: "Ceremonial Matcha", description: "Japanese ceremonial-grade matcha whisked to silken perfection with oat milk.", image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600", price: 110, discountPrice: 85, category: "hot-drinks", rating: 4.8 },
  { id: 4, name: "Midnight Mocha", description: "Dark Belgian valrhona chocolate with a triple espresso shot and smoked vanilla.", image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=600", price: 130, discountPrice: 0, category: "hot-drinks", rating: 4.6 },
  { id: 5, name: "Black Rose Lemonade", description: "Cold-pressed lemon with activated charcoal, rose water, and Himalayan pink salt.", image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600", price: 85, discountPrice: 70, category: "cold-drinks", rating: 4.8 },
  { id: 6, name: "Golden Turmeric Fizz", description: "Sparkling water with organic turmeric, ginger, and a touch of raw honey.", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600", price: 75, discountPrice: 0, category: "cold-drinks", rating: 4.5 },
  { id: 7, name: "Dragon Fruit Elixir", description: "Freshly blended dragon fruit with coconut water, lime, and fresh mint.", image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=600", price: 90, discountPrice: 0, category: "cold-drinks", rating: 4.7 },
  { id: 8, name: "Cold Brew Reserve", description: "48-hour slow-steeped cold brew with vanilla bean extract and oat cream.", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600", price: 100, discountPrice: 0, category: "cold-drinks", rating: 4.9 },
  { id: 9, name: "Wagyu A5 Medallion", description: "Grade A5 Japanese Wagyu seared tableside, truffle jus, roasted bone marrow.", image: "https://images.unsplash.com/photo-1558030006-450675393462?w=600", price: 980, discountPrice: 0, category: "main-meals", rating: 5.0 },
  { id: 10, name: "Lobster Thermidor", description: "Nova Scotia lobster in a cognac cream reduction, Gruyere gratin, fine herbs.", image: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=600", price: 760, discountPrice: 680, category: "main-meals", rating: 4.9 },
  { id: 11, name: "Black Truffle Risotto", description: "Carnaroli rice, 24-month aged Parmigiano-Reggiano, shaved black Perigord truffle.", image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600", price: 420, discountPrice: 0, category: "main-meals", rating: 4.8 },
  { id: 12, name: "Herb-Crusted Rack of Lamb", description: "French-trimmed lamb rack, pistachio herb crust, pomegranate jus, minted puree.", image: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=600", price: 580, discountPrice: 0, category: "main-meals", rating: 4.7 },
  { id: 13, name: "Valrhona Chocolate Sphere", description: "Dark Valrhona shell, liquid salted caramel core, gold leaf, vanilla anglaise.", image: "https://images.unsplash.com/photo-1542691457-cbe4df041eb2?w=600", price: 180, discountPrice: 150, category: "desserts", rating: 4.9 },
  { id: 14, name: "Rose & Lychee Pavlova", description: "Cloud-light meringue, rose-infused chantilly, fresh lychee, dried raspberry.", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600", price: 150, discountPrice: 0, category: "desserts", rating: 4.7 },
  { id: 15, name: "Gold Creme Brulee", description: "Tahitian vanilla bean custard, edible 24K gold dust, torched amber crust.", image: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=600", price: 140, discountPrice: 0, category: "desserts", rating: 4.8 },
  { id: 16, name: "Pistachio Millefeuille", description: "Crisp caramelized pastry layers, Sicilian pistachio cream, fresh raspberries.", image: "https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=600", price: 160, discountPrice: 130, category: "desserts", rating: 4.6 },
  { id: 17, name: "Chef's Tasting Menu", description: "7-course seasonal degustation, a complete journey through our kitchen's finest creations.", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600", price: 1200, discountPrice: 950, category: "offers", rating: 5.0 },
  { id: 18, name: "Brunch Royale Set", description: "2 hot drinks + 1 main + 1 dessert. Weekend exclusive, available 10AM to 3PM.", image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=600", price: 450, discountPrice: 320, category: "offers", rating: 4.8 },
  { id: 19, name: "Anniversary Package", description: "Candlelit private corner, champagne, custom cake, rose arrangement for two.", image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600", price: 800, discountPrice: 650, category: "offers", rating: 4.9 },
  { id: 20, name: "The Golden Hour", description: "2x cocktails + full mezze platter + appetizer. Daily 6PM to 8PM.", image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600", price: 380, discountPrice: 280, category: "offers", rating: 4.7 }
];


/* ============================================================
   SECTION 2: CART STATE
   ============================================================ */

let cart = [];


/* ============================================================
   SECTION 3: CORE RENDER FUNCTION
   ============================================================
   Call renderProducts(products, containerId) after fetching
   from Google Sheets to populate any category container.
   ============================================================ */

function renderProducts(products, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = "";

  if (!products || products.length === 0) {
    container.innerHTML = `<p style="grid-column:1/-1;color:var(--text-muted);font-style:italic;font-family:var(--font-display);font-size:1.1rem;padding:3rem 0;text-align:center;">Exquisite selections coming soon.</p>`;
    return;
  }

  products.forEach(function(product, index) {
    var card = createProductCard(product);
    card.style.animationDelay = (index * 0.08) + "s";
    card.classList.add("card-enter");
    container.appendChild(card);
  });

  requestAnimationFrame(function() {
    container.querySelectorAll(".card-enter").forEach(function(card) {
      card.classList.add("card-visible");
    });
  });
}


/* ============================================================
   SECTION 4: PRODUCT CARD BUILDER
   ============================================================ */

function createProductCard(product) {
  var hasDiscount = product.discountPrice && product.discountPrice > 0;
  var starsHtml = buildStarsHtml(product.rating);

  var priceHtml = hasDiscount
    ? '<div class="product-prices"><span class="price-original">' + product.price + ' EGP</span><span class="price-current">' + product.discountPrice + ' EGP</span></div>'
    : '<div class="product-prices"><span class="price-current no-discount">' + product.price + ' EGP</span></div>';

  var discountPercent = Math.round(((product.price - product.discountPrice) / product.price) * 100);
  var discountBadge = hasDiscount
    ? '<div class="product-discount-badge">' + discountPercent + '% OFF</div>'
    : "";

  var card = document.createElement("div");
  card.classList.add("product-card");
  card.dataset.productId = product.id;

  card.innerHTML =
    '<div class="product-image-wrap">' +
      '<img src="' + product.image + '" alt="' + product.name + '" loading="lazy" onerror="this.src=\'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600\'" />' +
      discountBadge +
    '</div>' +
    '<div class="product-body">' +
      '<p class="product-category">' + formatCategoryLabel(product.category) + '</p>' +
      '<h3 class="product-name">' + product.name + '</h3>' +
      '<p class="product-desc">' + product.description + '</p>' +
      '<div class="product-rating">' + starsHtml + '<span>(' + product.rating + ')</span></div>' +
      '<div class="product-footer">' +
        priceHtml +
        '<button class="add-to-cart-btn" data-id="' + product.id + '" aria-label="Add to cart"><i class="fa-solid fa-plus"></i></button>' +
      '</div>' +
    '</div>';

  card.querySelector(".add-to-cart-btn").addEventListener("click", function(e) {
    e.stopPropagation();
    addToCart(product);
  });

  return card;
}


/* ============================================================
   SECTION 5: HELPERS
   ============================================================ */

function buildStarsHtml(rating) {
  var html = "";
  var full = Math.floor(rating);
  var hasHalf = (rating % 1) >= 0.5;

  for (var i = 0; i < 5; i++) {
    if (i < full) {
      html += '<i class="fa-solid fa-star"></i>';
    } else if (i === full && hasHalf) {
      html += '<i class="fa-solid fa-star-half-stroke"></i>';
    } else {
      html += '<i class="fa-regular fa-star"></i>';
    }
  }
  return html;
}

function formatCategoryLabel(key) {
  var map = {
    "hot-drinks":  "Hot Drinks",
    "cold-drinks": "Cold Drinks",
    "main-meals":  "Main Meals",
    "desserts":    "Desserts",
    "offers":      "Special Offer"
  };
  return map[key] || key;
}


/* ============================================================
   SECTION 6: CART FUNCTIONS
   ============================================================ */

function addToCart(product) {
  var existing = cart.find(function(item) { return item.product.id === product.id; });
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ product: product, quantity: 1 });
  }
  updateCartUI();
  showCartToast();
}

function removeFromCart(productId) {
  cart = cart.filter(function(item) { return item.product.id !== productId; });
  updateCartUI();
  renderCartModal();
}

function updateCartUI() {
  var totalItems = cart.reduce(function(sum, item) { return sum + item.quantity; }, 0);
  var totalPrice = cart.reduce(function(sum, item) {
    var price = item.product.discountPrice > 0 ? item.product.discountPrice : item.product.price;
    return sum + price * item.quantity;
  }, 0);

  document.getElementById("cartCount").textContent = totalItems;
  document.getElementById("cartTotal").textContent = totalPrice.toLocaleString();
  document.getElementById("cartModalTotal").textContent = totalPrice.toLocaleString() + " EGP";

  var summary = document.getElementById("cartSummary");
  if (totalItems > 0) {
    summary.classList.add("visible");
  } else {
    summary.classList.remove("visible");
  }
}

function renderCartModal() {
  var container = document.getElementById("cartItems");
  if (cart.length === 0) {
    container.innerHTML = '<p class="cart-empty">Your order is empty.<br/>Begin your culinary journey.</p>';
    return;
  }

  container.innerHTML = cart.map(function(item) {
    var price = item.product.discountPrice > 0 ? item.product.discountPrice : item.product.price;
    return '<div class="cart-item">' +
      '<img src="' + item.product.image + '" alt="' + item.product.name + '" />' +
      '<div class="cart-item-info">' +
        '<div class="cart-item-name">' + item.product.name + '</div>' +
        '<div class="cart-item-price">' + price + ' EGP x ' + item.quantity + '</div>' +
      '</div>' +
      '<button class="cart-item-remove" data-id="' + item.product.id + '"><i class="fa-solid fa-trash-can"></i></button>' +
    '</div>';
  }).join("");

  container.querySelectorAll(".cart-item-remove").forEach(function(btn) {
    btn.addEventListener("click", function() {
      removeFromCart(Number(btn.dataset.id));
    });
  });
}

function openCart() {
  document.getElementById("cartModal").classList.add("open");
  document.getElementById("cartBackdrop").classList.add("open");
  renderCartModal();
}

function closeCart() {
  document.getElementById("cartModal").classList.remove("open");
  document.getElementById("cartBackdrop").classList.remove("open");
}

function showCartToast() {
  var summary = document.getElementById("cartSummary");
  summary.style.transform = "translateX(-50%) scale(1.05)";
  setTimeout(function() { summary.style.transform = ""; }, 300);
}


/* ============================================================
   SECTION 7: LOADER
   ============================================================ */

function hideLoader() {
  setTimeout(function() {
    document.getElementById("loader").classList.add("hidden");
    document.body.style.overflow = "";
  }, 2000);
}


/* ============================================================
   SECTION 8: NAVBAR
   ============================================================ */

function initNavbar() {
  var navbar    = document.getElementById("navbar");
  var hamburger = document.getElementById("hamburger");
  var navLinks  = document.getElementById("navLinks");

  window.addEventListener("scroll", function() {
    navbar.classList.toggle("scrolled", window.scrollY > 60);
    updateActiveNavLink();
  });

  hamburger.addEventListener("click", function() {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("mobile-open");
    document.body.classList.toggle("menu-open");
  });

  navLinks.querySelectorAll(".nav-link").forEach(function(link) {
    link.addEventListener("click", function() {
      hamburger.classList.remove("active");
      navLinks.classList.remove("mobile-open");
      document.body.classList.remove("menu-open");
    });
  });
}

function updateActiveNavLink() {
  var sections = document.querySelectorAll("section[id]");
  var links    = document.querySelectorAll(".nav-link");
  var currentId = "";

  sections.forEach(function(section) {
    if (window.scrollY >= section.offsetTop - 120) currentId = section.id;
  });

  links.forEach(function(link) {
    link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
  });
}


/* ============================================================
   SECTION 9: MENU TABS
   ============================================================ */

function initMenuTabs() {
  var tabs   = document.querySelectorAll(".tab-btn");
  var panels = document.querySelectorAll(".menu-panel");

  tabs.forEach(function(tab) {
    tab.addEventListener("click", function() {
      var category = tab.dataset.category;
      tabs.forEach(function(t) { t.classList.remove("active"); });
      panels.forEach(function(p) { p.classList.remove("active"); });
      tab.classList.add("active");
      document.getElementById("panel-" + category).classList.add("active");
    });
  });
}


/* ============================================================
   SECTION 10: SCROLL REVEAL
   ============================================================ */

function initReveal() {
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(function(el) {
    observer.observe(el);
  });
}


/* ============================================================
   SECTION 11: RESERVATION FORM
   ============================================================ */

function initReservationForm() {
  document.getElementById("reservationForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you! Your reservation request has been received. We will confirm shortly.");
    e.target.reset();
  });
}


/* ============================================================
   SECTION 12: GOOGLE SHEETS INTEGRATION
   ============================================================
   
   TO CONNECT GOOGLE SHEETS:
   1. Publish your sheet: File > Share > Publish to web > JSON
   2. Replace YOUR_GOOGLE_SHEET_ID_HERE with your Sheet ID
   3. In initApp(): comment out loadDummyData()
      and uncomment fetchFromGoogleSheets()
   
   Sheet columns should be:
   id | name | description | image | price | discountPrice | category | rating
   ============================================================ */

var SHEET_ID  = "YOUR_GOOGLE_SHEET_ID_HERE";
var SHEET_URL = "https://docs.google.com/spreadsheets/d/" + SHEET_ID + "/gviz/tq?tqx=out:json";

function fetchFromGoogleSheets() {
  fetch(SHEET_URL)
    .then(function(response) { return response.text(); })
    .then(function(text) {
      var jsonStr = text.replace(/^.*?\(/, "").replace(/\);?\s*$/, "");
      var data = JSON.parse(jsonStr);

      var products = data.table.rows.map(function(row) {
        return {
          id:            row.c[0] ? row.c[0].v : null,
          name:          row.c[1] ? row.c[1].v : "",
          description:   row.c[2] ? row.c[2].v : "",
          image:         row.c[3] ? row.c[3].v : "",
          price:         row.c[4] ? Number(row.c[4].v) : 0,
          discountPrice: row.c[5] ? Number(row.c[5].v) : 0,
          category:      row.c[6] ? row.c[6].v : "",
          rating:        row.c[7] ? Number(row.c[7].v) : 0
        };
      });

      var grouped = groupByCategory(products);
      Object.keys(grouped).forEach(function(category) {
        renderProducts(grouped[category], category + "-container");
      });
    })
    .catch(function(error) {
      console.error("Google Sheets fetch failed:", error);
      loadDummyData();
    });
}

function groupByCategory(products) {
  return products.reduce(function(acc, product) {
    var key = product.category;
    if (!acc[key]) acc[key] = [];
    acc[key].push(product);
    return acc;
  }, {});
}

function loadDummyData() {
  var grouped = groupByCategory(DUMMY_PRODUCTS);
  Object.keys(grouped).forEach(function(category) {
    renderProducts(grouped[category], category + "-container");
  });
}


/* ============================================================
   SECTION 13: CARD ANIMATION STYLES
   ============================================================ */

var cardStyles = document.createElement("style");
cardStyles.textContent =
  ".card-enter { opacity: 0; transform: translateY(20px); transition: opacity 0.5s ease, transform 0.5s ease; }" +
  ".card-enter.card-visible { opacity: 1; transform: translateY(0); }";
document.head.appendChild(cardStyles);


/* ============================================================
   SECTION 14: INIT APP
   ============================================================ */

function initApp() {
  document.body.style.overflow = "hidden";

  initNavbar();
  initMenuTabs();
  initReveal();
  initReservationForm();

  document.getElementById("viewCartBtn").addEventListener("click", openCart);
  document.getElementById("closeCart").addEventListener("click", closeCart);
  document.getElementById("cartBackdrop").addEventListener("click", closeCart);

  loadDummyData();
  // fetchFromGoogleSheets(); // uncomment when Google Sheets is ready

  hideLoader();
}

document.addEventListener("DOMContentLoaded", initApp);
