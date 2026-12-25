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

function
