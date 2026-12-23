const categories = [
  { id: 1, name: "Vegetables", icon: "🥦" },
  { id: 2, name: "Fruits", icon: "🍎" },
  { id: 3, name: "Grocery & Staples", icon: "🌾" },
  { id: 4, name: "Dairy Products", icon: "🥛" },
  { id: 5, name: "Bakery", icon: "🍞" },
  { id: 6, name: "Snacks", icon: "🍿" },
  { id: 7, name: "Beverages", icon: "🥤" },
  { id: 8, name: "Personal Care", icon: "🧴" },
  { id: 9, name: "Household Cleaning", icon: "🧹" },
  { id: 10, name: "Kitchen Essentials", icon: "🍽️" },
  { id: 11, name: "Baby Care", icon: "🍼" },
  { id: 12, name: "Stationery", icon: "✏️" },
  { id: 13, name: "Pet Care", icon: "🐾" },
  { id: 14, name: "Frozen Foods", icon: "❄️" }
];

const products = [
  {
    id: 1,
    name: "Fresh Tomatoes",
    category: "Vegetables",
    price: 40,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600",
    description: "Fresh and naturally ripened tomatoes."
  },
  {
    id: 2,
    name: "Fresh Potatoes",
    category: "Vegetables",
    price: 35,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600",
    description: "Quality potatoes for everyday cooking."
  },
  {
    id: 3,
    name: "Fresh Apples",
    category: "Fruits",
    price: 180,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600",
    description: "Crisp and delicious apples."
  },
  {
    id: 4,
    name: "Fresh Bananas",
    category: "Fruits",
    price: 60,
    unit: "dozen",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600",
    description: "Fresh bananas for your family."
  },
  {
    id: 5,
    name: "Basmati Rice",
    category: "Grocery & Staples",
    price: 120,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600",
    description: "Aromatic long-grain rice."
  },
  {
    id: 6,
    name: "Fresh Milk",
    category: "Dairy Products",
    price: 65,
    unit: "litre",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600",
    description: "Fresh dairy milk."
  },
  {
    id: 7,
    name: "Whole Wheat Bread",
    category: "Bakery",
    price: 45,
    unit: "packet",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600",
    description: "Soft and wholesome bread."
  },
  {
    id: 8,
    name: "Potato Chips",
    category: "Snacks",
    price: 30,
    unit: "packet",
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600",
    description: "Crunchy potato chips."
  }
];

const CART_KEY = "fbg_cart";

function readCart() {
  try {
    const value = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cart = readCart();

  const count = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const element = document.getElementById("cartCount");

  if (element) {
    element.textContent = count;
  }
}

function addToCart(productId) {
  const product = products.find(
    item => item.id === Number(productId)
  );

  if (!product) return;

  const cart = readCart();

  const existing = cart.find(
    item => item.id === product.id
  );

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      unit: product.unit,
      image: product.image
    });
  }

  saveCart(cart);

  alert(`${product.name} added to cart!`);
}

function renderCategories() {
  const container = document.getElementById("categoryGrid");

  if (!container) return;

  container.innerHTML = categories.map(category => `
    <a
      href="categories.html?category=${encodeURIComponent(category.name)}"
      class="category-card"
    >
      <span class="category-icon">${category.icon}</span>
      <h3>${category.name}</h3>
    </a>
  `).join("");
}

function renderProducts() {
  const container = document.getElementById("productGrid");

  if (!container) return;

  container.innerHTML = products.map(product => `
    <article class="product-card">

      <img
        src="${product.image}"
        alt="${product.name}"
        loading="lazy"
      >

      <div class="product-info">

        <h3>${product.name}</h3>

        <p>${product.category}</p>

        <p class="product-price">
          ₹${product.price} / ${product.unit}
        </p>

        <button
          class="add-button"
          data-product-id="${product.id}"
        >
          Add to Cart
        </button>

      </div>

    </article>
  `).join("");
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-product-id]");

  if (button) {
    addToCart(button.dataset.productId);
  }
});

document.addEventListener("DOMContentLoaded", () => {
  renderCategories();
  renderProducts();
  updateCartCount();

  const searchForm = document.getElementById("searchForm");

  if (searchForm) {
    searchForm.addEventListener("submit", event => {
      event.preventDefault();

      const query = document
        .getElementById("searchInput")
        .value.trim();

      if (query) {
        location.href =
          `shop.html?search=${encodeURIComponent(query)}`;
      }
    });
  }
});
