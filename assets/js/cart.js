// Shopping Cart logic for Verdant Sprout

const CART_STORAGE_KEY = 'verdant_sprout_cart';
const SHIPPING_THRESHOLD = 50.00;
const SHIPPING_COST = 5.99;
const TAX_RATE = 0.08; // 8% local tax

let cart = loadCart();

// Load cart from LocalStorage
function loadCart() {
  const data = localStorage.getItem(CART_STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

// Save cart to LocalStorage
function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  // Dispatch custom event to notify UI
  window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { cart } }));
}

// Add product to cart
function addToCart(productId, quantity = 1) {
  const product = products.find(p => p.id === productId);
  if (!product) return false;

  const existingItemIndex = cart.findIndex(item => item.id === productId);
  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: quantity
    });
  }

  saveCart();
  showToast(`${product.name} added to cart!`);
  return true;
}

// Update quantity
function updateQuantity(productId, quantity) {
  const itemIndex = cart.findIndex(item => item.id === productId);
  if (itemIndex === -1) return false;

  if (quantity <= 0) {
    cart.splice(itemIndex, 1);
  } else {
    cart[itemIndex].quantity = quantity;
  }

  saveCart();
  return true;
}

// Remove item from cart
function removeFromCart(productId) {
  const itemIndex = cart.findIndex(item => item.id === productId);
  if (itemIndex === -1) return false;
  
  const itemName = cart[itemIndex].name;
  cart.splice(itemIndex, 1);
  saveCart();
  showToast(`${itemName} removed from cart.`);
  return true;
}

// Clear cart
function clearCart() {
  cart = [];
  saveCart();
}

// Calculate cart values
function getCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal >= SHIPPING_THRESHOLD || subtotal === 0 ? 0.00 : SHIPPING_COST;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;
  const itemCount = cart.reduce((count, item) => count + item.quantity, 0);

  return {
    subtotal,
    shipping,
    tax,
    total,
    itemCount,
    shippingProgress: Math.min((subtotal / SHIPPING_THRESHOLD) * 100, 100)
  };
}

// Helper to show a toast message
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Automatically remove toast after animation completes
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// Simulate Order Checkout
function checkoutCart() {
  if (cart.length === 0) return null;

  const totals = getCartTotals();
  const orderId = 'VS-' + Math.floor(100000 + Math.random() * 900000);
  
  // Store order details in LocalStorage for tracking
  const order = {
    orderId,
    date: new Date().toISOString(),
    items: [...cart],
    totals,
    status: 'Placed', // Placed, Processing, Dispatched, Delivered
    statusTime: {
      Placed: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      Processing: null,
      Dispatched: null,
      Delivered: null
    }
  };

  localStorage.setItem('last_order', JSON.stringify(order));
  
  // Clear cart after checkout
  clearCart();
  
  return order;
}
