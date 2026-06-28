# PRODIGY_WD_03: Local Store E-commerce Platform

Welcome to **Verdant Sprout**, a premium e-commerce web application designed for a local boutique plant and botanical shop. This website is built using standard semantic **HTML5**, **Vanilla CSS** (for layout, glassmorphism, animations, and custom theme systems), and **Vanilla JavaScript** (for cart operations, dynamic rendering, and simulators).

This project fulfills **Task-03** of the Prodigy Infotech Web Development internship.

---

## 🌟 Key Features

1. **Elegant Aesthetic & Glassmorphism:**
   - Hand-curated color palette (Sage, Deep Forest, Warm Cream, Terracotta).
   - Glassmorphic panels, glowing dropshadows, smooth animations, and hover zoom effects.
2. **Light & Dark Theme Toggle:**
   - Switch between standard organic light mode and sleek modern dark mode with instant variable swaps.
3. **Comprehensive Product Catalog:**
   - Dynamic grid rendering with categories (Indoor Plants, Succulents, Accessories).
   - Real-time search indexing name and descriptions.
   - Dynamic sorting selectors (Price: Low/High, Top Rated, Alphabetical A-Z).
4. **Interactive Shopping Cart:**
   - Smooth slide-out sidebar drawer.
   - Dynamic badge updating on the cart header.
   - Free shipping progress threshold bar (free local delivery on orders over $50).
   - Real-time calculations of Subtotal, Shipping, 8% Local Tax, and Grand Total.
   - Quantity adjustment (+ / -) and direct removal from drawer.
5. **Product Detail Modal (Quick View):**
   - Click cards or "Quick View" to inspect descriptions and specific care indices (Sunlight, Water, Skill Level).
   - **Recalculating Reviews Engine:** View existing ratings and write a new review. The average rating and progress percentage bars recalculate automatically!
6. **Dynamic Order Tracking Simulator:**
   - After checkout, the system generates a unique order reference ID (`VS-XXXXXX`) and updates the state.
   - A visual timeline tracks active simulated steps (*Placed* ➔ *Processing* ➔ *Dispatched* ➔ *Delivered*) with real-time timers and updates.
   - Retains state across page refreshes via `localStorage` and supports looking up order status by ID.
7. **Customer Support Chatbot Helper:**
   - Floating support chat widget.
   - Automatically replies to questions about shipping, care, returns, or order tracking.

---

## 📂 Project Structure

```
PRODIGY_WD_03/
├── index.html            # Main HTML layout entrypoint
├── README.md             # Project documentation
└── assets/
    ├── css/
    │   ├── variables.css # Design system tokens (light/dark variables)
    │   ├── main.css      # General navbar, hero, grid catalog and footer layout
    │   └── modular.css   # Styles for sidebar, modals, chatbot, and toast notifications
    ├── js/
    │   ├── products.js   # Mock product database and reviews
    │   ├── cart.js       # Shopping cart operations & calculations
    │   └── app.js        # DOM bindings, search-sort-filter, and simulators
    └── images/           # High-resolution generated botanical assets
        ├── plant-monstera.png
        ├── plant-snake.png
        ├── plant-calathea.png
        └── plant-succulent.png
```

---

## 🚀 How to Run Locally

Since this is a client-side vanilla website, there are no dependencies or compilations needed.

### Method 1: Double-click (Direct Browser Launch)
1. Clone this repository:
   ```bash
   git clone https://github.com/<your-username>/PRODIGY_WD_03.git
   ```
2. Navigate to the folder and double-click `index.html` to open it in your default web browser.

### Method 2: Local Server (Recommended for Hot Reloading)
If you have **VS Code** with the **Live Server** extension:
1. Open the project folder in VS Code.
2. Click **Go Live** in the status bar at the bottom right.

Alternatively, if you have **Node.js** installed:
```bash
# Run a quick local server using npx
npx serve .
```

---

## 🛠️ Built With

* **HTML5:** Semantic architecture, accessible button attributes, viewport settings.
* **CSS3:** Custom variables (themes), Grid & Flexbox, Backdrop filters, transitions & keyframe animations.
* **JavaScript (ES6):** Custom browser events, localStorage manipulation, DOM APIs.

---

## 📝 License
This project is open-source and available under the MIT License.
