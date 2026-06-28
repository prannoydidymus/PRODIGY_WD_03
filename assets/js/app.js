// App UI Controller for Verdant Sprout

document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const productGrid = document.getElementById('product-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const sortSelect = document.getElementById('sort-select');
  const searchInput = document.getElementById('search-input');
  
  // Theme elements
  const themeToggle = document.getElementById('theme-toggle');
  
  // Cart drawer elements
  const cartTrigger = document.getElementById('cart-trigger');
  const cartDrawerOverlay = document.getElementById('cart-drawer-overlay');
  const btnCloseCart = document.getElementById('btn-close-cart');
  const cartItemsContainer = document.getElementById('cart-items');
  const cartCountBadges = document.querySelectorAll('.cart-count');
  
  // Cart totals
  const subtotalVal = document.getElementById('subtotal-val');
  const shippingVal = document.getElementById('shipping-val');
  const taxVal = document.getElementById('tax-val');
  const totalVal = document.getElementById('total-val');
  const shippingProgressFill = document.getElementById('shipping-progress-fill');
  const shippingProgressText = document.getElementById('shipping-progress-text');
  const btnCheckout = document.getElementById('btn-checkout');

  // Detail Modal elements
  const modalOverlay = document.getElementById('modal-overlay');
  const btnCloseModal = document.getElementById('btn-close-modal');
  const modalImg = document.getElementById('modal-img');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalPrice = document.getElementById('modal-price');
  const modalDesc = document.getElementById('modal-desc');
  const specLight = document.getElementById('spec-light');
  const specWater = document.getElementById('spec-water');
  const specLevel = document.getElementById('spec-level');
  
  // Modal Reviews
  const ratingBigNumber = document.getElementById('rating-big-number');
  const ratingReviewCount = document.getElementById('rating-review-count');
  const reviewsList = document.getElementById('reviews-list');
  const ratingBars = {
    5: document.getElementById('bar-5'),
    4: document.getElementById('bar-4'),
    3: document.getElementById('bar-3'),
    2: document.getElementById('bar-2'),
    1: document.getElementById('bar-1')
  };
  
  // Modal Review Form
  const reviewForm = document.getElementById('review-form');
  const reviewAuthorInput = document.getElementById('review-author');
  const reviewTextInput = document.getElementById('review-text');
  const starSelectBtns = document.querySelectorAll('.star-select-btn');
  let selectedRating = 5;

  // Order Tracking elements
  const trackingSection = document.getElementById('tracking-section');
  const trackingOrderIdDisplay = document.getElementById('tracking-order-id');
  const trackingProgressFill = document.getElementById('tracking-progress-fill');
  const trackingInput = document.getElementById('tracking-input');
  const btnTrackOrder = document.getElementById('btn-track-order');
  const timelineSteps = {
    Placed: document.getElementById('step-placed'),
    Processing: document.getElementById('step-processing'),
    Dispatched: document.getElementById('step-dispatched'),
    Delivered: document.getElementById('step-delivered')
  };

  // Support elements
  const supportWidget = document.getElementById('support-widget');
  const supportTrigger = document.getElementById('support-trigger');
  const chatMessages = document.getElementById('chat-messages');
  const chatInput = document.getElementById('chat-input');
  const btnSendChat = document.getElementById('btn-send-chat');

  // --- State Variables ---
  let activeCategory = 'All';
  let activeSearch = '';
  let activeSort = 'featured';
  let trackingInterval = null;
  let activeModalProductId = null;

  // --- Initializing App ---
  initTheme();
  renderProducts();
  renderCart();
  checkExistingTracking();

  // Scroll effect on header
  window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 20) {
      header.classList.add('scrolled', 'glass');
    } else {
      header.classList.remove('scrolled', 'glass');
    }
  });

  // --- Theme Toggle logic ---
  function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
  }

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });

  function updateThemeIcon(theme) {
    if (theme === 'dark') {
      themeToggle.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
        </svg>
      `;
    } else {
      themeToggle.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      `;
    }
  }

  // --- Product rendering & filtering ---
  function renderProducts() {
    // 1. Filter
    let filtered = products.filter(p => {
      const matchCat = activeCategory === 'All' || p.category === activeCategory;
      const matchSearch = p.name.toLowerCase().includes(activeSearch.toLowerCase()) || 
                          p.description.toLowerCase().includes(activeSearch.toLowerCase());
      return matchCat && matchSearch;
    });

    // 2. Sort
    if (activeSort === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (activeSort === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (activeSort === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (activeSort === 'name-az') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    // 3. Render HTML
    productGrid.classList.add('loading');
    
    setTimeout(() => {
      productGrid.innerHTML = '';
      if (filtered.length === 0) {
        productGrid.innerHTML = `<div class="empty-cart-message" style="grid-column: 1/-1;">No products found. Try adjustments.</div>`;
      } else {
        filtered.forEach(p => {
          const card = document.createElement('div');
          card.className = 'product-card';
          card.innerHTML = `
            ${p.tag ? `<div class="card-tag">${p.tag}</div>` : ''}
            <div class="card-img-container">
              <img src="${p.image}" alt="${p.name}">
              <div class="card-actions-hover">
                <button class="btn btn-primary btn-quickview" data-id="${p.id}">Quick View</button>
                <button class="btn btn-accent btn-add" data-id="${p.id}">Add to Cart</button>
              </div>
            </div>
            <div class="card-body">
              <div class="card-category">${p.category}</div>
              <h3 class="card-title">${p.name}</h3>
              <div class="card-rating">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span class="rating-value">${p.rating.toFixed(1)}</span>
                <span class="rating-count">(${p.reviewsCount})</span>
              </div>
              <div class="card-footer">
                <span class="card-price">$${p.price.toFixed(2)}</span>
                <button class="btn btn-icon btn-add-icon" data-id="${p.id}" style="color: var(--color-brand-primary)">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" style="width: 20px; height: 20px;">
                    <path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          `;
          productGrid.appendChild(card);
        });

        // Add Quick View & Add Cart button handlers
        document.querySelectorAll('.btn-quickview').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openProductModal(parseInt(btn.dataset.id));
          });
        });

        document.querySelectorAll('.btn-add, .btn-add-icon').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(parseInt(btn.dataset.id));
          });
        });
      }
      productGrid.classList.remove('loading');
    }, 200);
  }

  // --- Category Filters listeners ---
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      renderProducts();
    });
  });

  sortSelect.addEventListener('change', (e) => {
    activeSort = e.target.value;
    renderProducts();
  });

  searchInput.addEventListener('input', (e) => {
    activeSearch = e.target.value;
    renderProducts();
  });

  // --- Cart Drawer UI Controls ---
  cartTrigger.addEventListener('click', () => {
    cartDrawerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  const closeCart = () => {
    cartDrawerOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  btnCloseCart.addEventListener('click', closeCart);
  cartDrawerOverlay.addEventListener('click', (e) => {
    if (e.target === cartDrawerOverlay) closeCart();
  });

  window.addEventListener('cartUpdated', () => {
    renderCart();
  });

  function renderCart() {
    const totals = getCartTotals();

    // 1. Update Cart badging
    cartCountBadges.forEach(badge => {
      badge.textContent = totals.itemCount;
      badge.style.display = totals.itemCount > 0 ? 'flex' : 'none';
    });

    // 2. Clear & Render items
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="empty-cart-message">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <p>Your cart is empty</p>
        </div>
      `;
      btnCheckout.disabled = true;
    } else {
      btnCheckout.disabled = false;
      cart.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
          <div class="cart-item-img">
            <img src="${item.image}" alt="${item.name}">
          </div>
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            <div class="cart-item-actions">
              <div class="qty-selector">
                <button class="qty-btn btn-qty-dec" data-id="${item.id}">-</button>
                <span class="qty-val">${item.quantity}</span>
                <button class="qty-btn btn-qty-inc" data-id="${item.id}">+</button>
              </div>
              <button class="btn-remove-item" data-id="${item.id}">Remove</button>
            </div>
          </div>
        `;
        cartItemsContainer.appendChild(itemEl);
      });

      // Cart Action Listeners
      document.querySelectorAll('.btn-qty-dec').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = parseInt(btn.dataset.id);
          const item = cart.find(x => x.id === id);
          if (item) updateQuantity(id, item.quantity - 1);
        });
      });

      document.querySelectorAll('.btn-qty-inc').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = parseInt(btn.dataset.id);
          const item = cart.find(x => x.id === id);
          if (item) updateQuantity(id, item.quantity + 1);
        });
      });

      document.querySelectorAll('.btn-remove-item').forEach(btn => {
        btn.addEventListener('click', () => {
          removeFromCart(parseInt(btn.dataset.id));
        });
      });
    }

    // 3. Update values
    subtotalVal.textContent = `$${totals.subtotal.toFixed(2)}`;
    shippingVal.textContent = totals.shipping === 0 ? 'Free' : `$${totals.shipping.toFixed(2)}`;
    taxVal.textContent = `$${totals.tax.toFixed(2)}`;
    totalVal.textContent = `$${totals.total.toFixed(2)}`;

    // Free Shipping Progress
    shippingProgressFill.style.width = `${totals.shippingProgress}%`;
    if (totals.subtotal === 0) {
      shippingProgressText.innerHTML = `Add items to get free shipping!`;
    } else if (totals.subtotal >= SHIPPING_THRESHOLD) {
      shippingProgressText.innerHTML = `🎉 You qualify for <strong>FREE Local Delivery</strong>!`;
      shippingProgressFill.style.backgroundColor = 'var(--color-success)';
    } else {
      const remaining = SHIPPING_THRESHOLD - totals.subtotal;
      shippingProgressText.innerHTML = `Add <strong>$${remaining.toFixed(2)}</strong> more for <strong>FREE Delivery</strong>`;
      shippingProgressFill.style.backgroundColor = 'var(--color-accent)';
    }
  }

  // --- Checkout Simulator ---
  btnCheckout.addEventListener('click', () => {
    const order = checkoutCart();
    if (order) {
      closeCart();
      showToast(`Order Placed! ID: ${order.orderId}`, 'success');
      
      // Update tracking section & start progress
      renderTracking(order);
      simulateOrderTracking(order.orderId);
      
      // Smooth scroll to tracking section
      trackingSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  // --- Product Quick View Modal logic ---
  function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    activeModalProductId = productId;
    
    modalImg.src = product.image;
    modalImg.alt = product.name;
    modalCategory.textContent = product.category;
    modalTitle.textContent = product.name;
    modalPrice.textContent = `$${product.price.toFixed(2)}`;
    modalDesc.textContent = product.description;
    
    // Set Specs
    specLight.textContent = product.care.light;
    specWater.textContent = product.care.water;
    specLevel.textContent = product.care.level;
    
    // Update Review metrics
    updateModalReviews(product);
    
    // Reset review form
    reviewForm.reset();
    setFormRating(5);
    
    // Show Modal
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  const closeModal = () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    activeModalProductId = null;
  };

  btnCloseModal.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // Review Form Rating Star selection
  starSelectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const rating = parseInt(btn.dataset.rating);
      setFormRating(rating);
    });
  });

  function setFormRating(rating) {
    selectedRating = rating;
    starSelectBtns.forEach(btn => {
      const btnRating = parseInt(btn.dataset.rating);
      if (btnRating <= rating) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  // Handle Review submission
  reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const author = reviewAuthorInput.value.trim();
    const text = reviewTextInput.value.trim();
    
    if (!author || !text || !activeModalProductId) return;

    const product = products.find(p => p.id === activeModalProductId);
    if (!product) return;

    // Add review
    const newReview = {
      author,
      rating: selectedRating,
      text,
      date: new Date().toISOString().split('T')[0]
    };

    product.reviews.unshift(newReview);
    
    // Recompute total rating
    product.reviewsCount = product.reviews.length;
    const sum = product.reviews.reduce((sum, r) => sum + r.rating, 0);
    product.rating = sum / product.reviewsCount;

    // Refresh display
    updateModalReviews(product);
    renderProducts(); // Update rating stars on grid cards
    
    reviewForm.reset();
    setFormRating(5);
    showToast("Review submitted successfully!");
  });

  function updateModalReviews(product) {
    ratingBigNumber.textContent = product.rating.toFixed(1);
    ratingReviewCount.textContent = `Based on ${product.reviewsCount} reviews`;
    
    // Fill rating percentage bars
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    product.reviews.forEach(r => {
      counts[r.rating] = (counts[r.rating] || 0) + 1;
    });

    for (let stars = 1; stars <= 5; stars++) {
      const pct = product.reviewsCount > 0 ? (counts[stars] / product.reviewsCount) * 100 : 0;
      ratingBars[stars].style.width = `${pct}%`;
    }

    // List reviews
    reviewsList.innerHTML = '';
    product.reviews.forEach(r => {
      const revEl = document.createElement('div');
      revEl.className = 'review-item';
      
      let starsHtml = '';
      for (let i = 0; i < 5; i++) {
        starsHtml += `
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="${i < r.rating ? 'var(--color-star)' : 'var(--color-border)'}" style="width:12px; height:12px;">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        `;
      }

      revEl.innerHTML = `
        <div class="review-meta">
          <span class="review-author">${r.author}</span>
          <span class="review-stars">${starsHtml}</span>
        </div>
        <div class="review-text">${r.text}</div>
      `;
      reviewsList.appendChild(revEl);
    });
  }

  // --- Order Tracking Logic & Simulation ---
  function checkExistingTracking() {
    const lastOrder = localStorage.getItem('last_order');
    if (lastOrder) {
      const order = JSON.parse(lastOrder);
      renderTracking(order);
    }
  }

  function renderTracking(order) {
    trackingOrderIdDisplay.innerHTML = `Order: <strong>${order.orderId}</strong>`;
    
    // Status flow mapping
    const statuses = ['Placed', 'Processing', 'Dispatched', 'Delivered'];
    const currentIdx = statuses.indexOf(order.status);
    
    // Progress fill percentages
    const percentage = (currentIdx / (statuses.length - 1)) * 100;
    trackingProgressFill.style.width = `${percentage}%`;

    statuses.forEach((status, idx) => {
      const stepEl = timelineSteps[status];
      const timeEl = stepEl.querySelector('.step-time');
      
      stepEl.className = 'timeline-step'; // reset
      if (idx < currentIdx) {
        stepEl.classList.add('completed');
      } else if (idx === currentIdx) {
        stepEl.classList.add('active');
      }

      if (order.statusTime[status]) {
        timeEl.textContent = order.statusTime[status];
      } else {
        timeEl.textContent = '--:--';
      }
    });
  }

  function simulateOrderTracking(orderId) {
    if (trackingInterval) clearInterval(trackingInterval);

    let progress = 0;
    const stages = ['Placed', 'Processing', 'Dispatched', 'Delivered'];
    
    trackingInterval = setInterval(() => {
      progress++;
      if (progress >= stages.length) {
        clearInterval(trackingInterval);
        return;
      }
      
      const lastOrderData = localStorage.getItem('last_order');
      if (!lastOrderData) {
        clearInterval(trackingInterval);
        return;
      }

      const order = JSON.parse(lastOrderData);
      if (order.orderId !== orderId) {
        clearInterval(trackingInterval);
        return;
      }

      const newStatus = stages[progress];
      order.status = newStatus;
      order.statusTime[newStatus] = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      localStorage.setItem('last_order', JSON.stringify(order));
      renderTracking(order);
      
      showToast(`Order status updated: ${newStatus}`, 'info');
    }, 6000); // Progress stages every 6 seconds for demonstration
  }

  btnTrackOrder.addEventListener('click', () => {
    const trackingId = trackingInput.value.trim().toUpperCase();
    if (!trackingId) return;

    const lastOrderData = localStorage.getItem('last_order');
    if (!lastOrderData) {
      showToast("No simulated order found under that ID.", "info");
      return;
    }

    const order = JSON.parse(lastOrderData);
    if (order.orderId === trackingId) {
      renderTracking(order);
      showToast("Order loaded.");
    } else {
      showToast("No matching order found.", "info");
    }
  });

  // --- Customer Support Chatbot Logic ---
  supportTrigger.addEventListener('click', () => {
    supportWidget.classList.toggle('active');
    
    // Auto focus input when active
    if (supportWidget.classList.contains('active')) {
      chatInput.focus();
    }
  });

  btnSendChat.addEventListener('click', handleUserChatMessage);
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleUserChatMessage();
  });

  function handleUserChatMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    appendChatMessage(text, 'user');
    chatInput.value = '';

    // Auto-scroll messages
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Simulate thinking & bot response
    setTimeout(() => {
      const botResponse = generateBotResponse(text);
      appendChatMessage(botResponse, 'bot');
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 800);
  }

  function appendChatMessage(text, sender) {
    const msg = document.createElement('div');
    msg.className = `chat-msg ${sender}`;
    msg.textContent = text;
    chatMessages.appendChild(msg);
  }

  function generateBotResponse(userInput) {
    const input = userInput.toLowerCase();
    
    if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
      return "Hi there! Welcome to Verdant Sprout. How can I help you grow your collection today?";
    }
    if (input.includes('shipping') || input.includes('delivery')) {
      return "We offer free local delivery for orders over $50! For other orders, delivery is a flat $5.99. We deliver every Tuesday and Friday.";
    }
    if (input.includes('care') || input.includes('water')) {
      return "Each plant in our collection has specific water and light needs! Click 'Quick View' on any product card to see its full care schedule.";
    }
    if (input.includes('return') || input.includes('refund')) {
      return "We offer a 30-day health guarantee! If your plant shows signs of distress within 30 days, we'll swap it out or issue a full refund.";
    }
    if (input.includes('order') || input.includes('track')) {
      return "You can check your order status using the Tracking simulator at the bottom of the page! Just enter your order ID (e.g. VS-XXXXXX).";
    }
    
    return "I'm a virtual helper for Verdant Sprout. You can ask me about 'delivery', 'care tips', 'returns', or 'order tracking'!";
  }
});
