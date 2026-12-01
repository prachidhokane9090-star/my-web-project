// 1. PRODUCT DATA (later you can replace this with data from a backend/API)
const products = [
  { id: 1, name: "Wireless Headphones", price: 1999, category: "electronics", emoji: "🎧" },
  { id: 2, name: "Smart Watch",         price: 2999, category: "electronics", emoji: "⌚" },
  { id: 3, name: "Bluetooth Speaker",   price: 1499, category: "electronics", emoji: "🔊" },
  { id: 4, name: "Running Shoes",       price: 2499, category: "fashion",     emoji: "👟" },
  { id: 5, name: "Backpack",            price: 999,  category: "fashion",     emoji: "🎒" },
  { id: 6, name: "Sunglasses",          price: 699,  category: "fashion",     emoji: "🕶️" },
  { id: 7, name: "Table Lamp",          price: 799,  category: "home",        emoji: "💡" },
  { id: 8, name: "Coffee Mug",          price: 299,  category: "home",        emoji: "☕" }
];

// 2. STATE: cart is an array of { id, qty }. Saved in localStorage so it survives refresh.
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productList = document.getElementById("product-list");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const cartPanel = document.getElementById("cart-panel");
const cartItems = document.getElementById("cart-items");

// 3. SHOW PRODUCTS (with search + category filter)
function renderProducts() {
  const text = searchInput.value.toLowerCase();
  const cat = categorySelect.value;

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(text) && (cat === "all" || p.category === cat)
  );

  productList.innerHTML = filtered.map(p => `
    <div class="card">
      <div class="emoji">${p.emoji}</div>
      <h3>${p.name}</h3>
      <p class="price">₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    </div>
  `).join("") || "<p>No products found.</p>";
}

// 4. CART LOGIC
function addToCart(id) {
  const item = cart.find(i => i.id === id);
  if (item) item.qty++;
  else cart.push({ id, qty: 1 });
  saveAndRender();
}

function changeQty(id, change) {
  const item = cart.find(i => i.id === id);
  item.qty += change;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveAndRender();
}

function saveAndRender() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  let total = 0, count = 0;

  cartItems.innerHTML = cart.map(item => {
    const p = products.find(x => x.id === item.id);
    total += p.price * item.qty;
    count += item.qty;
    return `
      <div class="cart-item">
        <span>${p.emoji} ${p.name}<br>₹${p.price}</span>
        <span class="qty">
          <button onclick="changeQty(${p.id}, -1)">-</button>
          ${item.qty}
          <button onclick="changeQty(${p.id}, 1)">+</button>
        </span>
      </div>`;
  }).join("") || "<p>Your cart is empty.</p>";

  document.getElementById("cart-total").textContent = "₹" + total;
  document.getElementById("cart-count").textContent = count;
}

// 5. EVENTS
searchInput.addEventListener("input", renderProducts);
categorySelect.addEventListener("change", renderProducts);
document.getElementById("cart-btn").addEventListener("click", () => cartPanel.classList.remove("hidden"));
document.getElementById("close-cart").addEventListener("click", () => cartPanel.classList.add("hidden"));

// 6. START
renderProducts();
renderCart();
