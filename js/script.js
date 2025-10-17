// Sample product data
const products = [
  {
    id: 5,
    name: "Boneco Minato (Tricô)",
    anime: "Naruto",
    type: "tricô",
    price: 120.0,
    stock: 0,
    image: "../images/Minato.png",
    description:
      "Boneco artesanal de Minato Namikaze, o Quarto Hokage, feito com lã de alta qualidade.",
    reviews: [
      { name: "Hinata", rating: 5, comment: "Perfeito! Meu favorito." },
    ],
  },
  {
    id: 1,
    name: "Boneco Naruto (Tricô)",
    anime: "Naruto",
    type: "tricô",
    price: 89.9,
    stock: 10,
    image: "../images/Naruto.png",
    description:
      "Boneco artesanal de Naruto Uzumaki, feito com lã de alta qualidade.",
    reviews: [
      { name: "João", rating: 5, comment: "Adorei! Muito detalhado." },
      {
        name: "Maria",
        rating: 4,
        comment: "Bonito, mas demorou um pouco para chegar.",
      },
    ],
  },
  {
    id: 2,
    name: "Boneco Sukuna (Crochê)",
    anime: "Jujutsu Kaisen",
    type: "crochê",
    price: 110.0,
    stock: 5,
    image: "../images/Sukuna.png",
    description:
      "Boneco do Rei das Maldições, Sukuna, com detalhes impressionantes.",
    reviews: [{ name: "Ana", rating: 5, comment: "Incrível! Recomendo." }],
  },
  {
    id: 3,
    name: "Boneco Tanjiro (Tricô)",
    anime: "Demon Slayer",
    type: "tricô",
    price: 95.0,
    stock: 8,
    image: "../images/Tanjiro.png",
    description: "Boneco de Tanjiro Kamado, o caçador de demônios corajoso.",
    reviews: [{ name: "Pedro", rating: 5, comment: "Excelente qualidade!" }],
  },
  {
    id: 4,
    name: "Boneco Gojo (Crochê)",
    anime: "Jujutsu Kaisen",
    type: "crochê",
    price: 105.0,
    stock: 7,
    image: "../images/Satoro Gojo.png",
    description: "Boneco de Satoru Gojo, o feiticeiro mais forte.",
    reviews: [
      {
        name: "Lucas",
        rating: 4,
        comment: "Muito bom, mas o preço é um pouco alto.",
      },
    ],
  },
];

// Cart functionality
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (product.stock <= 0) {
    alert("Produto esgotado!");
    return;
  }
  const existingItem = cart.find((item) => item.id === productId);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart();
  updateCartCount();
  alert("Produto adicionado ao carrinho!");
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  renderCart();
}

function updateQuantity(productId, quantity) {
  const item = cart.find((item) => item.id === productId);
  if (item) {
    item.quantity = parseInt(quantity);
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      saveCart();
      renderCart();
    }
  }
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  // Update cart count in header if exists
}

function renderCart() {
  const cartItems = document.getElementById("cart-items");
  const totalPrice = document.getElementById("total-price");
  if (cartItems) {
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach((item) => {
      total += item.price * item.quantity;
      cartItems.innerHTML += `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <h3>${item.name}</h3>
                    <p>R$ ${item.price.toFixed(2)}</p>
                    <input type="number" value="${
                      item.quantity
                    }" min="1" onchange="updateQuantity(${
        item.id
      }, this.value)">
                    <button onclick="removeFromCart(${
                      item.id
                    })">Remover</button>
                </div>
            `;
    });
    if (totalPrice) totalPrice.textContent = total.toFixed(2);
  }
}

// Product rendering
function renderProducts(productsToRender, containerId) {
  const container = document.getElementById(containerId);
  if (container) {
    container.innerHTML = "";
    productsToRender.forEach((product) => {
      const buttonHtml =
        product.stock > 0
          ? `<button onclick="addToCart(${product.id})">Adicionar ao Carrinho</button>`
          : `<span class="out-of-stock">Esgotado</span>`;
      container.innerHTML += `
                <div class="product-card">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <p>R$ ${product.price.toFixed(2)}</p>
                        ${buttonHtml}
                    </div>
                </div>
            `;
    });
  }
}

// Filters
function applyFilters() {
  const animeFilter = document.getElementById("anime-filter")?.value;
  const typeFilter = document.getElementById("type-filter")?.value;
  const priceFilter = document.getElementById("price-filter")?.value;

  let filteredProducts = products.filter((product) => {
    return (
      (!animeFilter || product.anime === animeFilter) &&
      (!typeFilter || product.type === typeFilter)
    );
  });

  if (priceFilter === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (priceFilter === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  renderProducts(filteredProducts, "catalog-products");
}

// Product detail
function renderProductDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get("id"));
  const product = products.find((p) => p.id === productId);

  if (product) {
    const container = document.getElementById("product-detail");
    const buttonHtml =
      product.stock > 0
        ? `<button class="btn-primary" onclick="addToCart(${product.id})">Adicionar ao Carrinho</button>`
        : `<span class="out-of-stock">Esgotado</span>`;
    container.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h1>${product.name}</h1>
            <p>${product.description}</p>
            <p class="price">R$ ${product.price.toFixed(2)}</p>
            ${buttonHtml}
        `;
  }
}

// Reviews
function renderReviews() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get("id"));
  const product = products.find((p) => p.id === productId);

  if (product) {
    const container = document.getElementById("reviews-list");
    container.innerHTML = "";
    product.reviews.forEach((review) => {
      container.innerHTML += `
                <div class="review">
                    <h4>${review.name}</h4>
                    <p>Nota: ${review.rating}/5</p>
                    <p>${review.comment}</p>
                </div>
            `;
    });
  }
}

// Checkout functionality
function renderCheckoutSummary() {
  const checkoutSummary = document.getElementById("checkout-summary");
  if (checkoutSummary) {
    checkoutSummary.innerHTML = "";
    let total = 0;
    cart.forEach((item) => {
      total += item.price * item.quantity;
      checkoutSummary.innerHTML += `
                <div class="checkout-item">
                    <h3>${item.name}</h3>
                    <p>Quantidade: ${item.quantity}</p>
                    <p>R$ ${item.price.toFixed(2)} cada</p>
                    <p>Subtotal: R$ ${(item.price * item.quantity).toFixed(
                      2
                    )}</p>
                </div>
            `;
    });
    checkoutSummary.innerHTML += `<p class="checkout-total">Total: R$ ${total.toFixed(
      2
    )}</p>`;
  }
}

const checkoutForm = document.getElementById("checkout-form");
if (checkoutForm) {
  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Pedido finalizado com sucesso! (Simulação)");
    cart = [];
    saveCart();
    window.location.href = "index.html";
  });
}

// Dark mode functionality
function toggleDarkMode() {
  const body = document.body;
  const toggleBtn = document.getElementById("dark-mode-toggle");
  const isDark = body.classList.toggle("dark-mode");
  localStorage.setItem("darkMode", isDark ? "enabled" : "disabled");
  toggleBtn.textContent = isDark ? "☀️" : "🌙";
}

function loadDarkModePreference() {
  const darkMode = localStorage.getItem("darkMode");
  const toggleBtn = document.getElementById("dark-mode-toggle");
  if (darkMode === "enabled") {
    document.body.classList.add("dark-mode");
    if (toggleBtn) toggleBtn.textContent = "☀️";
  } else {
    if (toggleBtn) toggleBtn.textContent = "🌙";
  }
}

// Hamburger menu functionality
function toggleMenu() {
  const navLinks = document.querySelector(".nav-links");
  navLinks.classList.toggle("active");
}

function closeMenu() {
  const navLinks = document.querySelector(".nav-links");
  navLinks.classList.remove("active");
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  // Set current year in copyright
  const currentYearElement = document.getElementById("current-year");
  if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
  }

  loadDarkModePreference();
  renderProducts(products.slice(0, 4), "featured-products");
  renderProducts(products.slice(0, 4), "best-sellers");
  renderProducts(products, "catalog-products");
  renderCart();
  renderProductDetail();
  renderReviews();
  renderCheckoutSummary();

  // Add event listeners for filters
  document
    .getElementById("anime-filter")
    ?.addEventListener("change", applyFilters);
  document
    .getElementById("type-filter")
    ?.addEventListener("change", applyFilters);
  document
    .getElementById("price-filter")
    ?.addEventListener("change", applyFilters);

  // Dark mode toggle
  const toggleBtn = document.getElementById("dark-mode-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", toggleDarkMode);
  }

  // Hamburger menu toggle
  const hamburgerBtn = document.querySelector(".hamburger");
  if (hamburgerBtn) {
    hamburgerBtn.addEventListener("click", toggleMenu);
  }

  // Close menu when clicking outside or on a link
  document.addEventListener("click", (e) => {
    const navLinks = document.querySelector(".nav-links");
    const hamburger = document.querySelector(".hamburger");
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
      closeMenu();
    }
  });

  // Close menu when clicking on nav links
  const navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
});
