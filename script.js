const mockProducts = [
  {
    id: 1,
    title: "iPhone 13 Pro 256GB (Clean)",
    price: 650000,
    category: "phones",
    location: "Owerri, Imo",
    image: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&w=600&q=80",
    description: "Neatly used iPhone 13 Pro, battery health 89%, no scratches, comes with charger.",
    seller: "Chidi Tech"
  },
  {
    id: 2,
    title: "Toyota Corolla 2015 Model",
    price: 8500000,
    category: "vehicles",
    location: "Lagos",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80",
    description: "Registered, accident-free, AC chilling, neatly maintained.",
    seller: "AutoDeals NG"
  },
  {
    id: 3,
    title: "Men's Native Senator Wear",
    price: 25000,
    category: "fashion",
    location: "Owerri, Imo",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80",
    description: "Premium tailored senator wear, available in all sizes.",
    seller: "Classic Threads"
  },
  {
    id: 4,
    title: "HP Pavilion Core i7 16GB RAM",
    price: 420000,
    category: "electronics",
    location: "Port Harcourt",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80",
    description: "Great for coding and design, 512GB SSD, clean laptop.",
    seller: "Gadget Hub"
  },
  {
    id: 5,
    title: "2-in-1 Sofa & Bed Frame",
    price: 180000,
    category: "home",
    location: "Aba, Abia",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80",
    description: "Strong wooden frame with soft cushion, delivery available.",
    seller: "Home Comfort"
  },
  {
    id: 6,
    title: "Professional Website Design",
    price: 150000,
    category: "services",
    location: "Remote / Owerri",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
    description: "Modern responsive websites for businesses and startups.",
    seller: "MichaelDev"
  }
];

let currentCategory = "all";
let searchQuery = "";

const productGrid = document.getElementById("productGrid");
const listingCount = document.getElementById("listingCount");
const sectionTitle = document.getElementById("sectionTitle");
const searchInput = document.getElementById("searchInput");

function formatNaira(amount) {
  return "₦" + amount.toLocaleString("en-NG");
}

function renderProducts() {
  let filtered = mockProducts.filter(p => {
    const matchesCategory = currentCategory === "all" || p.category === currentCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
      <img src="${product.image}" alt="${product.title}" class="product-img" />
      <div class="product-info">
        <div class="product-price">${formatNaira(product.price)}</div>
        <div class="product-title">${product.title}</div>
        <div class="product-location"><i class="fa-solid fa-location-dot"></i> ${product.location}</div>
      </div>
    `;
    card.addEventListener("click", () => openProductModal(product));
    productGrid.appendChild(card);
  });
}

/* CATEGORY FILTER */
document.querySelectorAll(".cat-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    sectionTitle.textContent = currentCategory === "all"
      ? "All Listings"
      : btn.textContent.trim() + " Listings";
    renderProducts();
  });
});

/* SEARCH */
searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

document.getElementById("searchBtn").addEventListener("click", () => {
  searchQuery = searchInput.value;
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
      <i class="fa-solid fa-user"></i> ${product.seller}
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

  const newProduct = {
    id: Date.now(),
    title: document.getElementById("itemTitle").value,
    price: Number(document.getElementById("itemPrice").value),
    category: document.getElementById("itemCategory").value,
    location: document.getElementById("itemLocation").value,
    description: document.getElementById("itemDesc").value,
    image: "https://via.placeholder.com/600x400?text=MarketHub+Item",
    seller: "You (Demo Seller)"
  };

  mockProducts.unshift(newProduct);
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

/* CLOSE MODALS WHEN CLICKING OUTSIDE */
window.addEventListener("click", (e) => {
  if (e.target === productModal) productModal.classList.remove("active");
  if (e.target === sellModal) sellModal.classList.remove("active");
  if (e.target === loginModal) loginModal.classList.remove("active");
});

/* INITIAL RENDER */
renderProducts();