/* =========================
   THE GIFT GALLERY
   Cart logic (shared by all pages)
   Needs products.js to be loaded first.
========================= */

const CART_KEY = "giftGalleryCart";
const FREE_DELIVERY_ABOVE = 5000;   // Rs. 5,000 se upar delivery free
const DELIVERY_FEE = 250;           // warna Rs. 250 (demo)

// ---------- Storage ----------
function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch (error) {
        return [];
    }
}

function saveCart(cart) {
    try {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
        /* storage band ho to bhi page chalta rahe */
    }
    updateCartBadge();
}

// ---------- Cart actions ----------
// Ye ek object wapas deta hai: { ok: true/false, message: "..." }
function addToCart(id, qty = 1) {
    id = Number(id);
    const product = getProductById(id);

    if (!product) return { ok: false, message: "Product not found." };
    if (product.stock <= 0) return { ok: false, message: product.name + " is out of stock." };

    const cart = getCart();
    const item = cart.find(entry => entry.id === id);
    const newQty = (item ? item.qty : 0) + qty;

    if (newQty > product.stock) {
        return { ok: false, message: "Only " + product.stock + " left in stock." };
    }

    if (item) {
        item.qty = newQty;
    } else {
        cart.push({ id: id, qty: qty });
    }

    saveCart(cart);
    return { ok: true, message: product.name + " added to your bag." };
}

function updateQuantity(id, qty) {
    id = Number(id);
    qty = Number(qty);

    if (qty <= 0) {
        removeFromCart(id);
        return;
    }

    const product = getProductById(id);
    const cart = getCart();
    const item = cart.find(entry => entry.id === id);
    if (!item) return;

    item.qty = product ? Math.min(qty, product.stock) : qty;
    saveCart(cart);
}

function removeFromCart(id) {
    saveCart(getCart().filter(entry => entry.id !== Number(id)));
}

function clearCart() {
    saveCart([]);
}

// ---------- Cart info ----------
// Har item: { product, qty, lineTotal }
function getCartItems() {
    return getCart()
        .map(entry => ({ product: getProductById(entry.id), qty: entry.qty }))
        .filter(item => item.product)
        .map(item => ({ ...item, lineTotal: item.product.price * item.qty }));
}

function getCartCount() {
    return getCart().reduce((sum, entry) => sum + entry.qty, 0);
}

function getCartSubtotal() {
    return getCartItems().reduce((sum, item) => sum + item.lineTotal, 0);
}

function getDeliveryFee(subtotal = getCartSubtotal()) {
    if (subtotal === 0 || subtotal >= FREE_DELIVERY_ABOVE) return 0;
    return DELIVERY_FEE;
}

function getCartTotal() {
    const subtotal = getCartSubtotal();
    return subtotal + getDeliveryFee(subtotal);
}

// ---------- Bag count in the navbar ----------
function updateCartBadge() {
    const badge = document.getElementById("cartCount");
    if (badge) badge.textContent = getCartCount();
}

document.addEventListener("DOMContentLoaded", updateCartBadge);

// ---------- Orders (demo, browser me save hote hain) ----------
const ORDERS_KEY = "giftGalleryOrders";

function getOrders() {
    try {
        return JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
    } catch (error) {
        return [];
    }
}

function saveOrder(order) {
    const orders = getOrders();
    orders.unshift(order);   // naya order sab se upar
    try {
        localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch (error) {
        /* storage band ho to bhi page chalta rahe */
    }
}

// ---------- Promo codes (demo) ----------
const PROMO_KEY = "giftGalleryPromo";

// Naya code chahiye to yahan ek line jor dein
const PROMO_CODES = {
    GIFT15: { percent: 15, label: "15% off your first order" }
};

function getAppliedPromo() {
    try {
        const code = localStorage.getItem(PROMO_KEY);
        return code && PROMO_CODES[code] ? code : null;
    } catch (error) {
        return null;
    }
}

function applyPromo(input) {
    const code = String(input).trim().toUpperCase();

    if (code === "") return { ok: false, message: "Please enter a promo code." };
    if (!PROMO_CODES[code]) return { ok: false, message: "This promo code is not valid." };

    try {
        localStorage.setItem(PROMO_KEY, code);
    } catch (error) {
        /* ignore */
    }
    return { ok: true, message: "Code " + code + " applied: " + PROMO_CODES[code].label };
}

function removePromo() {
    try {
        localStorage.removeItem(PROMO_KEY);
    } catch (error) {
        /* ignore */
    }
}

function getDiscount(subtotal = getCartSubtotal()) {
    const code = getAppliedPromo();
    if (!code) return 0;
    return Math.round(subtotal * PROMO_CODES[code].percent / 100);
}

// ---------- Logged-in user (auth.js bhi yahi key use karti hai) ----------
function getSessionUser() {
    try {
        return JSON.parse(localStorage.getItem("giftGalleryCurrentUser"));
    } catch (error) {
        return null;
    }
}

// Navbar ka 👤 icon: login ho to Account page par le jaye
function updateAccountLink() {
    const link = document.querySelector('.nav-actions a[href="login.html"]');
    if (!link || !getSessionUser()) return;

    link.href = "account.html";
    link.setAttribute("aria-label", "My account");
}

document.addEventListener("DOMContentLoaded", updateAccountLink);