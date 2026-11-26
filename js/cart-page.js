/* =========================
   THE GIFT GALLERY
   Cart page
   Needs products.js and cart.js loaded first.
========================= */

const menuToggle     = document.getElementById("menuToggle");
const navLinks       = document.getElementById("navLinks");
const cartLayout     = document.getElementById("cartLayout");
const cartItemsBox   = document.getElementById("cartItems");
const emptyCart      = document.getElementById("emptyCart");
const subtotalAmount = document.getElementById("subtotalAmount");
const deliveryAmount = document.getElementById("deliveryAmount");
const totalAmount    = document.getElementById("totalAmount");
const deliveryBar    = document.getElementById("deliveryBar");
const deliveryNote   = document.getElementById("deliveryNote");
const clearCartBtn   = document.getElementById("clearCartBtn");

// ---------- Toast message ----------
let toastTimer;

function showToast(message, isError = false) {
    let toast = document.getElementById("toast");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        toast.setAttribute("role", "status");
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.className = "toast show" + (isError ? " toast-error" : "");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

// ---------- Rendering ----------
function itemHTML(item) {
    const p = item.product;

    return `
        <article class="cart-item">
            <a class="cart-thumb" href="product-details.html?id=${p.id}">
                <img src="${getProductImage(p)}" alt="${p.name}"
                     onerror="this.onerror=null; this.src='${placeholderImage(p.category)}'">
            </a>

            <div class="cart-item-info">
                <h3><a href="product-details.html?id=${p.id}">${p.name}</a></h3>
                <p class="product-category">${p.category}</p>
                <p class="cart-unit">${formatPrice(p.price)} each</p>
            </div>

            <div class="qty-box">
                <button type="button" class="qty-minus" data-id="${p.id}" aria-label="Decrease quantity">−</button>
                <input type="number" class="qty-input" data-id="${p.id}" value="${item.qty}" min="1" max="${p.stock}" aria-label="Quantity">
                <button type="button" class="qty-plus" data-id="${p.id}" aria-label="Increase quantity">+</button>
            </div>

            <p class="cart-line-total">${formatPrice(item.lineTotal)}</p>

            <button type="button" class="remove-btn" data-id="${p.id}" aria-label="Remove ${p.name}">✕</button>
        </article>`;
}

function renderCart() {
    const items = getCartItems();
    const isEmpty = items.length === 0;

    cartLayout.hidden = isEmpty;
    emptyCart.hidden = !isEmpty;
    updateCartBadge();

    if (isEmpty) return;

    cartItemsBox.innerHTML = items.map(itemHTML).join("");

    const subtotal = getCartSubtotal();
    const fee = getDeliveryFee(subtotal);

    subtotalAmount.textContent = formatPrice(subtotal);
    deliveryAmount.textContent = fee === 0 ? "Free" : formatPrice(fee);
    totalAmount.textContent = formatPrice(subtotal + fee);

    const percent = Math.min(100, Math.round((subtotal / FREE_DELIVERY_ABOVE) * 100));
    deliveryBar.style.width = percent + "%";

    deliveryNote.textContent =
        subtotal >= FREE_DELIVERY_ABOVE
            ? "🎉 You have free delivery on this order!"
            : "Add " + formatPrice(FREE_DELIVERY_ABOVE - subtotal) + " more for free delivery.";
}

// ---------- Events ----------
cartItemsBox.addEventListener("click", event => {
    const minus  = event.target.closest(".qty-minus");
    const plus   = event.target.closest(".qty-plus");
    const remove = event.target.closest(".remove-btn");

    if (minus) {
        const id = Number(minus.dataset.id);
        const entry = getCart().find(item => item.id === id);
        if (entry) updateQuantity(id, entry.qty - 1);
        renderCart();
    }

    if (plus) {
        const id = Number(plus.dataset.id);
        const entry = getCart().find(item => item.id === id);
        const product = getProductById(id);

        if (entry && product && entry.qty >= product.stock) {
            showToast("Only " + product.stock + " left in stock.", true);
        } else if (entry) {
            updateQuantity(id, entry.qty + 1);
        }
        renderCart();
    }

    if (remove) {
        removeFromCart(remove.dataset.id);
        renderCart();
    }
});

cartItemsBox.addEventListener("change", event => {
    const input = event.target.closest(".qty-input");
    if (!input) return;

    updateQuantity(input.dataset.id, input.value);
    renderCart();
});

clearCartBtn.addEventListener("click", () => {
    if (confirm("Remove all items from your bag?")) {
        clearCart();
        renderCart();
    }
});

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// ---------- Start ----------
renderCart();