let mockProducts = [
  {
    id: 1,
    title: "iPhone 13 Pro 256GB (Clean)",
    price: 650000,
    category: "phones",
    location: "Owerri, Imo",
    image: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&w=600&q=80",
    description: "Neatly used iPhone 13 Pro, battery health 89%, no scratches, comes with charger.",
    seller: "Chidi Tech",
    condition: "Used",
    verified: true,
    keywords: ["phone", "phones", "iphone", "mobile", "smartphone", "apple", "device"]
  },
  {
    id: 2,
    title: "Toyota Corolla 2015 Model",
    price: 8500000,
    category: "vehicles",
    location: "Lagos",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80",
    description: "Registered, accident-free, AC chilling, neatly maintained.",
    seller: "AutoDeals NG",
    condition: "Used",
    verified: true,
    keywords: ["car", "cars", "vehicle", "vehicles", "toyota", "corolla", "motor", "auto", "ride"]
  },
  {
    id: 3,
    title: "Men's Native Senator Wear",
    price: 25000,
    category: "fashion",
    location: "Owerri, Imo",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80",
    description: "Premium tailored senator wear, available in all sizes.",
    seller: "Classic Threads",
    condition: "Brand New",
    verified: false,
    keywords: ["outfit", "outfits", "wear", "senator", "native", "cloth", "clothes", "fashion", "men"]
  },
  {
    id: 4,
    title: "HP Pavilion Core i7 16GB RAM",
    price: 420000,
    category: "electronics",
    location: "Port Harcourt",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80",
    description: "Great for coding and design, 512GB SSD, clean laptop.",
    seller: "Gadget Hub",
    condition: "Used",
    verified: true,
    keywords: ["laptop", "laptops", "computer", "pc", "hp", "pavilion", "notebook"]
  },
  {
    id: 5,
    title: "2-in-1 Sofa & Bed Frame",
    price: 180000,
    category: "home",
    location: "Aba, Abia",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80",
    description: "Strong wooden frame with soft cushion, delivery available.",
    seller: "Home Comfort",
    condition: "Brand New",
    verified: false,
    keywords: ["sofa", "sofas", "bed", "bed frame", "furniture", "couch", "home", "chair"]
  },
  {
    id: 6,
    title: "Professional Website Design",
    price: 150000,
    category: "services",
    location: "Remote / Owerri",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
    description: "Modern responsive websites for businesses and startups.",
    seller: "MichaelDev",
    condition: "Service",
    verified: true,
    keywords: ["website", "web", "design", "site", "landing page", "developer", "coding"]
  }
];

let currentCategory = "all";
let searchQuery = "";

const productGrid = document.getElementById("productGrid");
const listingCount = document.getElementById("listingCount");
const sectionTitle = document.getElementById("sectionTitle");
const searchInput = document.getElementById("searchInput");
const heroSearchInput = document.getElementById("heroSearchInput");
const suggestionsDropdown = document.getElementById("suggestionsDropdown");

function formatNaira(amount) {
  return "₦" + Number(amount).toLocaleString("en-NG");
}

function formatNaira(amount) {
  return "₦" + Number(amount).toLocaleString("en-NG");
}

function matchesSearchTerm(product, query) {
  if (!query) return true;
  const q = query.toLowerCase().trim();
  const words = q.split(/\s+/);

  const haystack = [
    product.title || "",
    product.location || "",
    product.category || "",
    product.condition || "",
    product.description || "",
    product.seller || "",
    ...(product.keywords || [])
  ].join(" ").toLowerCase();

  return words.every(w => haystack.includes(w));
}

function renderProducts() {
  const q = searchQuery.trim();

  let filtered = mockProducts.filter(p => {
    const matchesCategory = currentCategory === "all" || p.category === currentCategory;
    return matchesCategory && matchesSearchTerm(p, q);
  });

  if (filtered.length === 0 && q !== "") {
    filtered = mockProducts;
  }

  listingCount.textContent = `${filtered.length} ad${filtered.length === 1 ? "" : "s"}`;
  productGrid.innerHTML = "";

  if (filtered.length === 0) {
    productGrid.innerHTML = `<p style="grid-column:1/-1; color:#666; padding:20px;">No listings found.</p>`;
    return;
  }

  filtered.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-img-wrap">
        <img src="${product.image}" alt="${product.title}" class="product-img" />
        ${product.verified ? `<span class="trust-badge"><i class="fa-solid fa-shield-halved"></i> Verified</span>` : ""}
      </div>
      <div class="product-info">
        <div class="product-price">${formatNaira(product.price)}</div>
        <div class="product-title">${product.title}</div>
        <div class="product-location"><i class="fa-solid fa-location-dot"></i> ${product.location} ${product.condition ? "• " + product.condition : ""}</div>
      </div>
    `;
    card.addEventListener("click", () => openProductModal(product));
    productGrid.appendChild(card);
  });
}

function setCategory(cat, label) {
  currentCategory = cat;
  sectionTitle.textContent = cat === "all" ? "All Listings" : `${label} Listings`;

  document.querySelectorAll(".sidebar-item").forEach(i => {
    i.classList.toggle("active", i.dataset.category === cat);
  });
  document.querySelectorAll(".cat-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.category === cat);
  });

  renderProducts();
}

document.querySelectorAll(".sidebar-item").forEach(item => {
  item.addEventListener("click", () => {
    const label = item.querySelector("span").textContent.trim().replace("All Categories", "All");
    setCategory(item.dataset.category, label);
  });
});

document.querySelectorAll(".cat-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    setCategory(btn.dataset.category, btn.textContent.trim());
  });
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

document.getElementById("searchBtn").addEventListener("click", () => {
  searchQuery = searchInput.value;
  renderProducts();
});

function renderSuggestions(query) {
  if (!suggestionsDropdown) return;
  const q = query.toLowerCase().trim();

  if (q.length < 2) {
    suggestionsDropdown.classList.remove("active");
    suggestionsDropdown.innerHTML = "";
    return;
  }

  const suggestions = mockProducts
    .filter(p => matchesSearchTerm(p, q))
    .slice(0, 6);

  if (suggestions.length === 0) {
    suggestionsDropdown.classList.remove("active");
    suggestionsDropdown.innerHTML = "";
    return;
  }

  suggestionsDropdown.innerHTML = suggestions.map(p => {
    const title = p.title || "Untitled Ad";
    const category = p.category || "general";
    return `
      <div class="suggestion-item" onclick="selectSuggestion('${title.replace(/'/g, "\\'")}')">
        <span><strong>${title}</strong> <small style="color:#00875a;">in ${category}</small></span>
        <i class="fa-solid fa-magnifying-glass"></i>
      </div>
    `;
  }).join("");

  suggestionsDropdown.classList.add("active");
}

function selectSuggestion(title) {
  searchQuery = title;
  if (heroSearchInput) heroSearchInput.value = title;
  if (searchInput) searchInput.value = title;
  suggestionsDropdown.classList.remove("active");
  renderProducts();
}

if (heroSearchInput) {
  heroSearchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    if (searchInput) searchInput.value = e.target.value;
    renderSuggestions(e.target.value);
    renderProducts();
  });
}

document.getElementById("heroSearchBtn").addEventListener("click", () => {
  searchQuery = heroSearchInput.value;
  if (searchInput) searchInput.value = heroSearchInput.value;
  suggestionsDropdown.classList.remove("active");
  renderProducts();
});

/* PRODUCT MODAL */
const productModal = document.getElementById("productModal");
const productModalBody = document.getElementById("productModalBody");

function openProductModal(product) {
  productModalBody.innerHTML = `
    <img src="${product.image}" alt="${product.title}" class="detail-img" />
    <div class="detail-price">${formatNaira(product.price)}</div>
    <div class="detail-title">${product.title}</div>
    <div class="detail-meta">
      <i class="fa-solid fa-location-dot"></i> ${product.location} &nbsp;|&nbsp;
      <i class="fa-solid fa-user"></i> ${product.seller} &nbsp;|&nbsp;
      ${product.condition || "Used"}
    </div>
    <p class="detail-desc">${product.description}</p>
    <div class="detail-actions">
      <button class="call-btn" onclick="alert('Calling seller: ${product.seller} (Demo)')"><i class="fa-solid fa-phone"></i> Call</button>
      <button class="chat-btn" onclick="alert('Opening WhatsApp chat with ${product.seller} (Demo)')"><i class="fa-brands fa-whatsapp"></i> Chat</button>
    </div>
  `;
  productModal.classList.add("active");
}

document.getElementById("closeProductModal").addEventListener("click", () => {
  productModal.classList.remove("active");
});

/* SELL MODAL */
const sellModal = document.getElementById("sellModal");
document.getElementById("openSellModal").addEventListener("click", () => {
  sellModal.classList.add("active");
});
document.getElementById("closeSellModal").addEventListener("click", () => {
  sellModal.classList.remove("active");
});

document.getElementById("sellForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const imageInput = document.getElementById("itemImage").value.trim();

  const newProduct = {
    id: Date.now(),
    title: document.getElementById("itemTitle").value,
    price: Number(document.getElementById("itemPrice").value),
    category: document.getElementById("itemCategory").value,
    location: document.getElementById("itemLocation").value,
    description: document.getElementById("itemDesc").value,
    image: imageInput || "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
    seller: "You (Demo Seller)",
    condition: "Brand New",
    verified: true,
    keywords: []
  };

  mockProducts.unshift(newProduct);
  mySellerAds.unshift({ ...newProduct, seller: "You", status: "active" });

  renderProducts();
  e.target.reset();
  sellModal.classList.remove("active");
  alert("Ad posted successfully (Frontend demo)!");
});

/* LOGIN MODAL */
const loginModal = document.getElementById("loginModal");
document.getElementById("openLoginModal").addEventListener("click", () => {
  loginModal.classList.add("active");
});
document.getElementById("closeLoginModal").addEventListener("click", () => {
  loginModal.classList.remove("active");
});
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Login demo — ready to connect to backend auth API.");
  loginModal.classList.remove("active");
});

/* SELLER DASHBOARD */
let mySellerAds = [
  {
    id: 101,
    title: "iPhone 13 Pro 256GB (Clean)",
    price: 650000,
    category: "phones",
    location: "Owerri, Imo",
    image: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&w=600&q=80",
    description: "Neatly used iPhone 13 Pro.",
    seller: "You",
    status: "active"
  },
  {
    id: 102,
    title: "Men's Native Senator Wear",
    price: 25000,
    category: "fashion",
    location: "Owerri, Imo",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80",
    description: "Premium tailored senator wear.",
    seller: "You",
    status: "active"
  }
];

const dashboardModal = document.getElementById("dashboardModal");
const sellerAdsList = document.getElementById("sellerAdsList");
const statTotalAds = document.getElementById("statTotalAds");
const statActiveAds = document.getElementById("statActiveAds");
const statSoldAds = document.getElementById("statSoldAds");

function renderDashboard() {
  const total = mySellerAds.length;
  const active = mySellerAds.filter(a => a.status === "active").length;
  const sold = mySellerAds.filter(a => a.status === "sold").length;

  statTotalAds.textContent = total;
  statActiveAds.textContent = active;
  statSoldAds.textContent = sold;

  sellerAdsList.innerHTML = "";

  if (mySellerAds.length === 0) {
    sellerAdsList.innerHTML = `<p style="color:#666; font-size:0.9rem; text-align:center; padding:16px;">You have no ads yet. Tap "+ New Ad" to post one.</p>`;
    return;
  }

  mySellerAds.forEach(ad => {
    const item = document.createElement("div");
    item.className = "dash-item";
    item.innerHTML = `
      <div class="dash-item-left">
        <img src="${ad.image}" class="dash-item-img" alt="${ad.title}" />
        <div class="dash-item-info">
          <div class="dash-item-title">${ad.title}</div>
          <div class="dash-item-price">${formatNaira(ad.price)}</div>
          <span class="dash-badge ${ad.status === "active" ? "badge-active" : "badge-sold"}">
            ${ad.status.toUpperCase()}
          </span>
        </div>
      </div>
      <div class="dash-item-actions">
        <button class="dash-action-btn toggle-status-btn" onclick="toggleAdStatus(${ad.id})">
          ${ad.status === "active" ? "Mark Sold" : "Mark Active"}
        </button>
        <button class="dash-action-btn delete-ad-btn" onclick="deleteSellerAd(${ad.id})">
          Delete
        </button>
      </div>
    `;
    sellerAdsList.appendChild(item);
  });
}

function toggleAdStatus(id) {
  const ad = mySellerAds.find(a => a.id === id);
  if (ad) {
    ad.status = ad.status === "active" ? "sold" : "active";
    renderDashboard();
  }
}

function deleteSellerAd(id) {
  mySellerAds = mySellerAds.filter(a => a.id !== id);
  renderDashboard();
}

document.getElementById("openDashboardModal").addEventListener("click", () => {
  renderDashboard();
  dashboardModal.classList.add("active");
});
document.getElementById("closeDashboardModal").addEventListener("click", () => {
  dashboardModal.classList.remove("active");
});
document.getElementById("dashNewAdBtn").addEventListener("click", () => {
  dashboardModal.classList.remove("active");
  sellModal.classList.add("active");
});

window.addEventListener("click", (e) => {
  if (e.target === productModal) productModal.classList.remove("active");
  if (e.target === sellModal) sellModal.classList.remove("active");
  if (e.target === loginModal) loginModal.classList.remove("active");
  if (e.target === dashboardModal) dashboardModal.classList.remove("active");
});

document.addEventListener("click", (e) => {
  if (suggestionsDropdown && !e.target.closest(".hero-inner")) {
    suggestionsDropdown.classList.remove("active");
  }
});

renderProducts();
