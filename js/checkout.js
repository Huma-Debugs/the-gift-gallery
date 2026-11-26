/* =========================
   THE GIFT GALLERY
   Checkout page
   Needs products.js and cart.js loaded first.
========================= */

const menuToggle      = document.getElementById("menuToggle");
const navLinks        = document.getElementById("navLinks");
const checkoutLayout  = document.getElementById("checkoutLayout");
const emptyCheckout   = document.getElementById("emptyCheckout");
const orderSuccess    = document.getElementById("orderSuccess");
const form            = document.getElementById("checkoutForm");
const summaryItems    = document.getElementById("summaryItems");

const fieldNames = ["fullName", "phone", "email", "city", "address"];

// ---------- Order summary ----------
function renderSummary() {
    const items = getCartItems();

    if (items.length === 0) {
        checkoutLayout.hidden = true;
        emptyCheckout.hidden = false;
        return;
    }

    summaryItems.innerHTML = items.map(item => `
        <div class="mini-item">
            <img src="${getProductImage(item.product)}" alt=""
                 onerror="this.onerror=null; this.src='${placeholderImage(item.product.category)}'">
            <div>
                <p class="mini-name">${item.product.name}</p>
                <p class="mini-qty">Qty: ${item.qty}</p>
            </div>
            <strong>${formatPrice(item.lineTotal)}</strong>
        </div>`).join("");

    const subtotal = getCartSubtotal();
    const fee = getDeliveryFee(subtotal);
    const discount = getDiscount(subtotal);

    document.getElementById("subtotalAmount").textContent = formatPrice(subtotal);
    document.getElementById("discountRow").hidden = discount === 0;
    document.getElementById("discountAmount").textContent = "− " + formatPrice(discount);
    document.getElementById("deliveryAmount").textContent = fee === 0 ? "Free" : formatPrice(fee);
    document.getElementById("totalAmount").textContent = formatPrice(subtotal - discount + fee);
}


// ---------- Validation ----------
function setError(name, message) {
    document.getElementById(name + "Error").textContent = message;
    document.getElementById(name).classList.toggle("invalid", message !== "");
}

function validateForm() {
    const value = name => document.getElementById(name).value.trim();
    let valid = true;

    // Pehle sab errors saaf karo
    fieldNames.forEach(name => setError(name, ""));

    if (value("fullName").length < 3) {
        setError("fullName", "Please enter your full name.");
        valid = false;
    }

    // 03XXXXXXXXX ya +923XXXXXXXXX
    const phone = value("phone").replace(/[\s-]/g, "");
    if (!/^(\+92|0)?3\d{9}$/.test(phone)) {
        setError("phone", "Enter a valid mobile number, e.g. 03001234567.");
        valid = false;
    }

    if (value("email") !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) {
        setError("email", "Please enter a valid email address.");
        valid = false;
    }

    if (value("city").length < 2) {
        setError("city", "Please enter your city.");
        valid = false;
    }

    if (value("address").length < 10) {
        setError("address", "Please enter your full delivery address.");
        valid = false;
    }

    return valid;
}

// ---------- Place order ----------
function placeOrder() {
    const items = getCartItems();
    const subtotal = getCartSubtotal();
    const fee = getDeliveryFee(subtotal);
    const discount = getDiscount(subtotal);
    const value = name => document.getElementById(name).value.trim();

    const order = {
        id: "GG-" + Math.floor(10000 + Math.random() * 90000),
        date: new Date().toISOString(),
        status: "Pending",
        userId: (getSessionUser() || {}).id || null,
        payment: "Cash on Delivery",
        customer: {
            name: value("fullName"),
            phone: value("phone"),
            email: value("email"),
            city: value("city"),
            address: value("address"),
            notes: value("notes")
        },
        items: items.map(item => ({
            id: item.product.id,
            name: item.product.name,
            price: item.product.price,
            qty: item.qty
        })),
        subtotal: subtotal,
        discount: discount,
        promo: getAppliedPromo(),
        delivery: fee,
        total: subtotal - discount + fee
    };

        saveOrder(order);

    // Stock kam karo
    items.forEach(item => {
        const product = products.find(p => p.id === item.product.id);
        if (product) product.stock = Math.max(0, product.stock - item.qty);
    });
    saveProducts(products);

    clearCart();
    removePromo();

    document.getElementById("orderNumber").textContent = order.id;
    document.getElementById("successDetails").textContent =
        "We will deliver to " + order.customer.city + " and call you on " +
        order.customer.phone + ". Total to pay on delivery: " + formatPrice(order.total) + ".";

    checkoutLayout.hidden = true;
    orderSuccess.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------- Events ----------
form.addEventListener("submit", event => {
    event.preventDefault();

    if (validateForm()) {
        placeOrder();
    } else {
        const firstInvalid = form.querySelector(".invalid");
        if (firstInvalid) firstInvalid.focus();
    }
});

// Jab user theek karna shuru kare to uska error hat jaye
fieldNames.forEach(name => {
    document.getElementById(name).addEventListener("input", () => setError(name, ""));
});

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// ---------- Promo code ----------
const promoInput   = document.getElementById("promoInput");
const promoBtn     = document.getElementById("promoBtn");
const promoMessage = document.getElementById("promoMessage");

function showPromoMessage(text, ok) {
    promoMessage.textContent = text;
    promoMessage.className = "promo-message " + (ok ? "ok" : "bad");
}

function refreshPromoUI() {
    const code = getAppliedPromo();

    if (code) {
        promoInput.value = code;
        promoInput.disabled = true;
        promoBtn.textContent = "Remove";
        showPromoMessage("Code " + code + " applied: " + PROMO_CODES[code].label, true);
    } else {
        promoInput.disabled = false;
        promoBtn.textContent = "Apply";
    }
}

promoBtn.addEventListener("click", () => {
    if (getAppliedPromo()) {
        removePromo();
        promoInput.value = "";
        showPromoMessage("Promo code removed.", true);
    } else {
        const result = applyPromo(promoInput.value);
        showPromoMessage(result.message, result.ok);
    }

    refreshPromoUI();
    renderSummary();
});

promoInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        event.preventDefault();
        promoBtn.click();
    }
});

// ---------- Start ----------
renderSummary();
refreshPromoUI();