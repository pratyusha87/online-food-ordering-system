// ========== API CONFIGURATION ==========
const API_URL = "http://localhost:5000/api";
let authToken = localStorage.getItem("authToken");
let currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
let cart = JSON.parse(localStorage.getItem("cart") || "[]");
let allFoods = [];
let filteredFoods = [];
let currentFilter = "All";

// ========== DOM ELEMENTS ==========
const authModal = document.getElementById("authModal");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const foodContainer = document.getElementById("foodContainer");
const cartCount = document.getElementById("cartCount");
const toast = document.getElementById("toast");

// ========== INITIALIZATION ==========
document.addEventListener("DOMContentLoaded", () => {
  updateNavBar();
  loadFoods();
  if (!authToken) {
    showAuthModal();
  }
});

// ========== AUTHENTICATION ==========
function showAuthModal() {
  authModal.classList.add("active");
  switchToLogin();
}

function closeAuthModal() {
  if (authToken) {
    authModal.classList.remove("active");
  }
}

function switchToLogin() {
  loginForm.classList.remove("hidden");
  registerForm.classList.add("hidden");
}

function switchToRegister() {
  loginForm.classList.add("hidden");
  registerForm.classList.remove("hidden");
}

async function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      showToast(data.message || "Login failed", "error");
      return;
    }

    // Save auth token and user
    authToken = data.token;
    currentUser = data.user;
    localStorage.setItem("authToken", authToken);
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    showToast("Login successful! Welcome " + currentUser.name, "success");
    closeAuthModal();
    updateNavBar();
    
    // Clear form
    document.getElementById("loginEmail").value = "";
    document.getElementById("loginPassword").value = "";
  } catch (error) {
    showToast("Error: " + error.message, "error");
  }
}

async function handleRegister(event) {
  event.preventDefault();
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  const phone = document.getElementById("regPhone").value;
  const address = document.getElementById("regAddress").value;
  const city = document.getElementById("regCity").value;
  const pincode = document.getElementById("regPincode").value;

  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, phone, address, city, pincode })
    });

    const data = await response.json();

    if (!response.ok) {
      showToast(data.message || "Registration failed", "error");
      return;
    }

    // Auto login after registration
    authToken = data.token;
    currentUser = data.user;
    localStorage.setItem("authToken", authToken);
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    showToast("Registration successful! Welcome " + currentUser.name, "success");
    closeAuthModal();
    updateNavBar();
    
    // Clear form
    document.querySelectorAll(".form-section input").forEach(input => input.value = "");
  } catch (error) {
    showToast("Error: " + error.message, "error");
  }
}

function logout() {
  authToken = null;
  currentUser = null;
  cart = [];
  localStorage.removeItem("authToken");
  localStorage.removeItem("currentUser");
  localStorage.removeItem("cart");
  showToast("Logged out successfully", "success");
  showHome();
  updateNavBar();
  setTimeout(() => showAuthModal(), 500);
}

// ========== NAVIGATION ==========
function updateNavBar() {
  const userBtn = document.getElementById("userBtn");
  const cartBtn = document.getElementById("cartBtn");
  
  if (authToken && currentUser) {
    userBtn.style.display = "flex";
    cartBtn.style.display = "flex";
  } else {
    userBtn.style.display = "none";
    cartBtn.style.display = "none";
  }
  
  updateCartCount();
}

function toggleUserMenu() {
  const userMenu = document.getElementById("userMenu");
  userMenu.classList.toggle("hidden");
}

// Close menu when clicking outside
document.addEventListener("click", (e) => {
  const userMenu = document.getElementById("userMenu");
  const userBtn = document.getElementById("userBtn");
  if (!userBtn.contains(e.target) && !userMenu.contains(e.target)) {
    userMenu.classList.add("hidden");
  }
});

// ========== PAGE NAVIGATION ==========
function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => page.classList.add("hidden"));
  document.getElementById(pageId).classList.remove("hidden");
}

function showHome() {
  showPage("homePage");
}

function showMenu() {
  currentFilter = "All";
  filteredFoods = [...allFoods];
  renderFoods();
  showPage("menuPage");
  setTimeout(() => document.querySelector(".food-container").scrollIntoView({ behavior: "smooth" }), 100);
}

function scrollToMenu() {
  if (!authToken) {
    showAuthModal();
    return;
  }
  showMenu();
}

function showCart() {
  renderCart();
  showPage("cartPage");
}

function showOrders() {
  if (!authToken) {
    showAuthModal();
    return;
  }
  renderOrders();
  showPage("ordersPage");
}

function showProfile() {
  document.getElementById("userMenu").classList.add("hidden");
  renderProfile();
  showPage("profilePage");
}

// ========== FOOD MANAGEMENT ==========
async function loadFoods() {
  try {
    const response = await fetch(`${API_URL}/foods`);
    const data = await response.json();
    allFoods = data.data || data;
    filteredFoods = [...allFoods];
    renderFoods();
  } catch (error) {
    console.error("Error loading foods:", error);
    showToast("Error loading menu", "error");
  }
}

function renderFoods() {
  foodContainer.innerHTML = "";
  
  if (filteredFoods.length === 0) {
    foodContainer.innerHTML = `<div class="loading">No items found</div>`;
    return;
  }

  filteredFoods.forEach(food => {
    const foodCard = document.createElement("div");
    foodCard.classList.add("food-card");

    const foodImage = food.image || "https://via.placeholder.com/280x200?text=Food";
    const rating = food.rating || 4.5;
    const reviews = food.reviews || 0;

    foodCard.innerHTML = `
      <img src="${foodImage}" alt="${food.name}" />
      <div class="food-card-content">
        <span class="food-card-category">${food.category || "Lunch"}</span>
        <h3>${food.name}</h3>
        <div class="food-card-meta">
          <span class="food-card-rating">⭐ ${rating} (${reviews} reviews)</span>
        </div>
        <p>${food.description || "Delicious freshly prepared food"}</p>
        <div class="food-card-footer">
          <h4>₹${food.price}</h4>
          <button onclick="addToCart('${food._id}', '${food.name}', ${food.price})" class="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-bold transition-all transform hover:scale-105 flex items-center gap-2">
            <i class="fas fa-shopping-cart"></i> Add
          </button>
        </div>
      </div>
    `;

    foodContainer.appendChild(foodCard);
  });
}

function filterByCategory(category) {
  currentFilter = category;
  
  // Update active button
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.remove("active");
  });
  event.target.classList.add("active");

  // Filter foods
  if (category === "All") {
    filteredFoods = [...allFoods];
  } else {
    filteredFoods = allFoods.filter(food => food.category === category);
  }

  renderFoods();
}

// ========== CART MANAGEMENT ==========
function addToCart(foodId, foodName, price) {
  if (!authToken) {
    showAuthModal();
    return;
  }

  // Find food item
  const food = allFoods.find(f => f._id === foodId);
  
  // Check if item already in cart
  const existingItem = cart.find(item => item.foodId === foodId);
  
  if (existingItem) {
    existingItem.quantity++;
    existingItem.total = existingItem.quantity * existingItem.price;
  } else {
    cart.push({
      foodId,
      name: foodName,
      price,
      quantity: 1,
      total: price
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  showToast(`${foodName} added to cart!`, "success");
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = count;
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const cartEmpty = document.getElementById("cartEmpty");
  const cartSummary = document.getElementById("cartSummary");

  if (cart.length === 0) {
    cartItems.innerHTML = "";
    cartEmpty.classList.remove("hidden");
    cartSummary.classList.add("hidden");
    return;
  }

  cartEmpty.classList.add("hidden");
  cartSummary.classList.remove("hidden");

  cartItems.innerHTML = "";
  let subtotal = 0;

  cart.forEach((item, index) => {
    subtotal += item.total;
    const cartItem = document.createElement("div");
    cartItem.classList.add("cart-item");

    cartItem.innerHTML = `
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>₹${item.price} each</p>
      </div>
      <div class="cart-item-actions">
        <div class="quantity-control">
          <button onclick="decreaseQuantity(${index})">−</button>
          <span>${item.quantity}</span>
          <button onclick="increaseQuantity(${index})">+</button>
        </div>
        <div class="cart-item-total">₹${item.total}</div>
        <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;

    cartItems.appendChild(cartItem);
  });

  document.getElementById("subtotal").textContent = `₹${subtotal}`;
  document.getElementById("totalAmount").textContent = `₹${subtotal + 50}`;
}

function increaseQuantity(index) {
  cart[index].quantity++;
  cart[index].total = cart[index].quantity * cart[index].price;
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  renderCart();
}

function decreaseQuantity(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity--;
    cart[index].total = cart[index].quantity * cart[index].price;
  } else {
    removeFromCart(index);
    return;
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  renderCart();
}

function removeFromCart(index) {
  const itemName = cart[index].name;
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  renderCart();
  showToast(`${itemName} removed from cart`, "success");
}

function proceedToCheckout() {
  if (cart.length === 0) {
    showToast("Your cart is empty", "error");
    return;
  }

  // Pre-fill checkout form with user details
  document.getElementById("deliveryAddress").value = currentUser.address || "";
  document.getElementById("deliveryCity").value = currentUser.city || "";
  document.getElementById("deliveryPincode").value = currentUser.pincode || "";

  // Render order summary
  renderCheckoutSummary();

  showPage("checkoutPage");
}

function renderCheckoutSummary() {
  const checkoutSummary = document.getElementById("checkoutSummary");
  let subtotal = 0;

  const items = cart.map(item => {
    subtotal += item.total;
    return `
      <div class="order-item">
        <span>${item.name} x ${item.quantity}</span>
        <span>₹${item.total}</span>
      </div>
    `;
  }).join("");

  checkoutSummary.innerHTML = `
    ${items}
    <div class="summary-row">
      <span>Subtotal:</span>
      <span>₹${subtotal}</span>
    </div>
    <div class="summary-row">
      <span>Delivery Fee:</span>
      <span>₹50</span>
    </div>
    <div class="summary-row total">
      <span>Total:</span>
      <span>₹${subtotal + 50}</span>
    </div>
  `;
}

async function placeOrder(event) {
  event.preventDefault();

  if (cart.length === 0) {
    showToast("Your cart is empty", "error");
    return;
  }

  const deliveryAddress = document.getElementById("deliveryAddress").value;
  const deliveryCity = document.getElementById("deliveryCity").value;
  const deliveryPincode = document.getElementById("deliveryPincode").value;
  const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

  const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
  const totalAmount = subtotal + 50;

  try {
    const response = await fetch(`${API_URL}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${authToken}`
      },
      body: JSON.stringify({
        items: cart,
        totalAmount,
        deliveryAddress,
        deliveryCity,
        deliveryPincode,
        paymentMethod
      })
    });

    const data = await response.json();

    if (!response.ok) {
      showToast(data.message || "Order failed", "error");
      return;
    }

    showToast("Order placed successfully! 🎉", "success");
    
    // Clear cart
    cart = [];
    localStorage.removeItem("cart");
    updateCartCount();

    // Redirect to orders
    setTimeout(() => {
      showOrders();
    }, 1000);

  } catch (error) {
    showToast("Error: " + error.message, "error");
  }
}

// ========== ORDERS DISPLAY ==========
async function renderOrders() {
  const ordersList = document.getElementById("ordersList");
  
  try {
    const response = await fetch(`${API_URL}/orders/user/my-orders`, {
      headers: {
        "Authorization": `Bearer ${authToken}`
      }
    });

    const data = await response.json();
    const orders = data.data || [];

    if (orders.length === 0) {
      ordersList.innerHTML = `
        <div class="cart-empty">
          <i class="fas fa-inbox"></i>
          <p>No orders yet. Start ordering!</p>
          <button class="btn-primary" onclick="showMenu()">Browse Menu</button>
        </div>
      `;
      return;
    }

    ordersList.innerHTML = "";

    orders.forEach(order => {
      const orderCard = document.createElement("div");
      orderCard.classList.add("order-card");

      const itemsList = order.items.map(item => `
        <div class="order-item">
          <span>${item.name} x ${item.quantity}</span>
          <span>₹${item.total || item.price * item.quantity}</span>
        </div>
      `).join("");

      const statusClass = order.status.toLowerCase().replace(" ", "-");

      orderCard.innerHTML = `
        <div class="order-header">
          <div>
            <div class="order-id">Order #${order._id.substring(0, 8).toUpperCase()}</div>
            <div class="order-detail-row">
              <span>${new Date(order.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
          <span class="order-status ${statusClass}">${order.status}</span>
        </div>
        
        <div class="order-details">
          <div class="order-detail-row">
            <span>Delivery Address:</span>
            <span>${order.deliveryAddress}, ${order.deliveryCity} - ${order.deliveryPincode}</span>
          </div>
          <div class="order-detail-row">
            <span>Payment Method:</span>
            <span>${order.paymentMethod}</span>
          </div>
          <div class="order-detail-row">
            <span>Delivery Time:</span>
            <span>${order.deliveryTime}</span>
          </div>
        </div>

        <div class="order-items">
          <h4>Items</h4>
          ${itemsList}
        </div>

        <div class="summary-row total">
          <span>Total Amount:</span>
          <span>₹${order.totalAmount}</span>
        </div>
      `;

      if (order.status !== "Delivered" && order.status !== "Cancelled") {
        const cancelBtn = document.createElement("button");
        cancelBtn.classList.add("btn-secondary");
        cancelBtn.textContent = "Cancel Order";
        cancelBtn.onclick = () => cancelOrder(order._id);
        orderCard.appendChild(cancelBtn);
      }

      ordersList.appendChild(orderCard);
    });

  } catch (error) {
    ordersList.innerHTML = `<p style="color: red;">Error loading orders</p>`;
    console.error("Error:", error);
  }
}

async function cancelOrder(orderId) {
  if (!confirm("Are you sure you want to cancel this order?")) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/orders/${orderId}/cancel`, {
      method: "PATCH",
      headers: {
        "Authorization": `Bearer ${authToken}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      showToast(data.message || "Cancellation failed", "error");
      return;
    }

    showToast("Order cancelled successfully", "success");
    renderOrders();
  } catch (error) {
    showToast("Error: " + error.message, "error");
  }
}

// ========== PROFILE DISPLAY ==========
function renderProfile() {
  document.getElementById("profileName").textContent = currentUser.name;
  document.getElementById("profileEmail").textContent = currentUser.email;
  document.getElementById("profilePhone").textContent = currentUser.phone;
  document.getElementById("profileAddress").textContent = currentUser.address;
  document.getElementById("profileCity").textContent = currentUser.city;
  document.getElementById("profilePincode").textContent = currentUser.pincode;
}

// ========== UTILITY FUNCTIONS ==========
function showToast(message, type = "info") {
  toast.textContent = message;
  toast.className = `toast active ${type}`;
  
  setTimeout(() => {
    toast.classList.remove("active");
  }, 3000);
}

// Show home page on load
showHome();
