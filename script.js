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
    verified: true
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
    verified: true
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
    verified: false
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
    verified: true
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
    verified: false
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
    verified: true
  }
];

let currentCategory = "all";
let searchQuery = "";

const productGrid = document.getElementById("productGrid");
const listingCount = document.getElementById("listingCount");
const sectionTitle = document.getElementById("sectionTitle");
const searchInput = document.getElementById("searchInput");
const heroSearchInput = document.getElementById("heroSearchInput");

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

/* CATEGORY FILTER — Sidebar + Mobile */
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
    setCategory(btn.dataset.category, btn.textContent
