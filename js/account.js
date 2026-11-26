/* =========================
   THE GIFT GALLERY
   My Account page
   Needs products.js, cart.js and auth.js loaded first.
========================= */

const guestBox    = document.getElementById("accountGuest");
const accountMain = document.getElementById("accountMain");
const user        = getCurrentUser();

// ---------- Not logged in ----------
if (!user) {
    guestBox.hidden = false;
} else {
    accountMain.hidden = false;
    setupAccount();
}

function setupAccount() {
    const firstName = user.name.split(" ")[0];

    document.getElementById("avatar").textContent = user.name.charAt(0).toUpperCase();
    document.getElementById("greetName").textContent = "Hello, " + firstName;
    document.getElementById("greetEmail").textContent = user.email;

    if (user.role === "admin") {
        document.getElementById("adminLink").hidden = false;
    }

    renderOrders();
    setupProfile();
    setupTabs();

    document.getElementById("logoutBtn").addEventListener("click", () => {
        logoutUser();
        window.location.href = "login.html";
    });
}

// ---------- Orders ----------
function formatDate(iso) {
    return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function orderHTML(order) {
    const itemsHTML = order.items.map(item => `
        <div class="order-line">
            <span>${item.name} × ${item.qty}</span>
            <span>${formatPrice(item.price * item.qty)}</span>
        </div>`).join("");

    return `
        <details class="order-card">
            <summary>
                <div>
                    <strong>${order.id}</strong>
                    <span class="order-date">${formatDate(order.date)}</span>
                </div>
                <span class="status status-${order.status.toLowerCase()}">${order.status}</span>
                <strong class="order-total">${formatPrice(order.total)}</strong>
            </summary>

            <div class="order-body">
                ${itemsHTML}
                ${order.discount ? `<div class="order-line"><span>Discount (${order.promo})</span><span>− ${formatPrice(order.discount)}</span></div>` : ""}
                <div class="order-line"><span>Delivery</span><span>${order.delivery === 0 ? "Free" : formatPrice(order.delivery)}</span></div>
                <div class="order-line order-line-total"><span>Total</span><span>${formatPrice(order.total)}</span></div>

                <p class="order-meta"><strong>Deliver to:</strong> ${order.customer.name}, ${order.customer.address}, ${order.customer.city}</p>
                <p class="order-meta"><strong>Payment:</strong> ${order.payment}</p>
            </div>
        </details>`;
}

function renderOrders() {
    // Is user ke orders: userId match, ya purane orders jin ki email match kare
    const myOrders = getOrders().filter(order =>
        order.userId === user.id ||
        (!order.userId && order.customer.email && order.customer.email.toLowerCase() === user.email)
    );

    document.getElementById("ordersList").innerHTML = myOrders.map(orderHTML).join("");
    document.getElementById("noOrders").hidden = myOrders.length > 0;
}

// ---------- Profile ----------
function setupProfile() {
    const nameInput  = document.getElementById("fullName");
    const phoneInput = document.getElementById("phone");
    const message    = document.getElementById("profileMessage");

    nameInput.value = user.name;
    phoneInput.value = user.phone || "";
    document.getElementById("email").value = user.email;

    function setError(name, text) {
        document.getElementById(name + "Error").textContent = text;
        document.getElementById(name).classList.toggle("invalid", text !== "");
    }

    document.getElementById("profileForm").addEventListener("submit", event => {
        event.preventDefault();
        message.hidden = true;
        setError("fullName", "");
        setError("phone", "");

        const name = nameInput.value.trim();
        const phone = phoneInput.value.trim();
        let valid = true;

        if (name.length < 3) {
            setError("fullName", "Please enter your full name.");
            valid = false;
        }

        if (phone !== "" && !/^(\+92|0)?3\d{9}$/.test(phone.replace(/[\s-]/g, ""))) {
            setError("phone", "Enter a valid mobile number, e.g. 03001234567.");
            valid = false;
        }

        if (!valid) return;

        const users = getUsers();
        const saved = users.find(u => u.id === user.id);
        if (!saved) return;

        saved.name = name;
        saved.phone = phone;
        saveUsers(users);
        setCurrentUser(saved);

        document.getElementById("avatar").textContent = name.charAt(0).toUpperCase();
        document.getElementById("greetName").textContent = "Hello, " + name.split(" ")[0];

        message.textContent = "Your profile has been updated.";
        message.className = "form-message success";
        message.hidden = false;
    });
}

// ---------- Tabs ----------
function setupTabs() {
    const buttons = document.querySelectorAll(".tab-btn[data-tab]");

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"));
            button.classList.add("active");

            document.getElementById("panel-orders").hidden = button.dataset.tab !== "orders";
            document.getElementById("panel-profile").hidden = button.dataset.tab !== "profile";
        });
    });
}