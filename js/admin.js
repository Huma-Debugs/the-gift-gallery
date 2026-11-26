/* =========================
   THE GIFT GALLERY
   Admin dashboard (DEMO)
   Needs products.js, cart.js and auth.js loaded first.
========================= */

const $ = id => document.getElementById(id);
const STATUSES = ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"];
const adminUser = getCurrentUser();

// ---------- Helpers ----------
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

function fmtDate(iso) {
    return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function statusClass(status) {
    return "status status-" + status.toLowerCase();
}

function stockClass(product) {
    return product.stock <= 0 ? "out" : product.stock <= 5 ? "low" : "in";
}

// ---------- Overview ----------
function renderOverview() {
    const orders = getOrders();
    const revenue = orders
        .filter(order => order.status !== "Cancelled")
        .reduce((sum, order) => sum + order.total, 0);

    const stats = [
        ["Products", products.length],
        ["Low stock", products.filter(p => p.stock > 0 && p.stock <= 5).length],
        ["Out of stock", products.filter(p => p.stock <= 0).length],
        ["Total orders", orders.length],
        ["Pending orders", orders.filter(o => o.status === "Pending").length],
        ["Revenue (not cancelled)", formatPrice(revenue)]
    ];

    $("statsGrid").innerHTML = stats.map(([label, value]) => `
        <div class="stat-card"><p>${label}</p><strong>${value}</strong></div>`).join("");

    $("recentOrders").innerHTML = orders.length
        ? orders.slice(0, 5).map(order => `
            <div class="order-line">
                <span>${order.id} · ${order.customer.name}</span>
                <span class="${statusClass(order.status)}">${order.status}</span>
            </div>`).join("")
        : "<p class='muted-text'>No orders yet.</p>";

    const low = products.filter(p => p.stock <= 5).sort((a, b) => a.stock - b.stock);

    $("lowStock").innerHTML = low.length
        ? low.map(p => `
            <div class="order-line">
                <span>${p.name}</span>
                <span class="badge-pill ${stockClass(p)}">${p.stock <= 0 ? "Out of stock" : p.stock + " left"}</span>
            </div>`).join("")
        : "<p class='muted-text'>All products have enough stock.</p>";
}

// ---------- Products ----------
function renderProducts() {
    const term = $("productSearch").value.trim().toLowerCase();
    const list = products.filter(p =>
        p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term));

    $("productRows").innerHTML = list.length ? list.map(p => `
        <tr>
            <td>
                <div class="cell-product">
                    <img src="${getProductImage(p)}" alt=""
                         onerror="this.onerror=null; this.src='${placeholderImage(p.category)}'">
                    <span>${p.name}</span>
                </div>
            </td>
            <td>${p.category}</td>
            <td>${formatPrice(p.price)}</td>
            <td><input type="number" class="stock-input" data-id="${p.id}" value="${p.stock}" min="0" aria-label="Stock for ${p.name}"></td>
            <td><span class="badge-pill ${stockClass(p)}">${getAvailability(p)}</span></td>
            <td class="row-actions">
                <button type="button" class="link-btn edit" data-id="${p.id}">Edit</button>
                <button type="button" class="link-btn danger delete" data-id="${p.id}">Delete</button>
            </td>
        </tr>`).join("")
        : "<tr><td colspan='6' class='muted-text'>No products found.</td></tr>";
}

function showDialogError(text) {
    $("dialogError").textContent = text;
    $("dialogError").hidden = false;
}

function openProductDialog(product) {
    $("dialogError").hidden = true;
    $("dialogTitle").textContent = product ? "Edit Product" : "Add Product";

    $("pId").value = product ? product.id : "";
    $("pName").value = product ? product.name : "";
    $("pCategory").value = product ? product.category : Object.keys(categoryStyle)[0];
    $("pPrice").value = product ? product.price : "";
    $("pStock").value = product ? product.stock : "";
    $("pImage").value = product && product.images[0] ? product.images[0] : "";
    $("pDescription").value = product ? product.description : "";
    $("pBest").checked = product ? product.bestSeller : false;
    $("pNew").checked = product ? product.isNew : false;

    $("productDialog").showModal();
}

$("pCategory").innerHTML = Object.keys(categoryStyle)
    .map(name => `<option value="${name}">${name}</option>`).join("");

$("addProductBtn").addEventListener("click", () => openProductDialog(null));
$("cancelDialog").addEventListener("click", () => $("productDialog").close());
$("productSearch").addEventListener("input", renderProducts);

$("productForm").addEventListener("submit", event => {
    event.preventDefault();

    const name = $("pName").value.trim();
    const price = Number($("pPrice").value);
    const stock = Number($("pStock").value);
    const description = $("pDescription").value.trim();

    if (name.length < 3)  return showDialogError("Please enter a product name (at least 3 letters).");
    if (!(price > 0))     return showDialogError("Please enter a price greater than 0.");
    if ($("pStock").value === "" || !Number.isInteger(stock) || stock < 0)
                          return showDialogError("Stock must be a whole number, 0 or more.");
    if (description.length < 10) return showDialogError("Please write a short description (at least 10 letters).");

    const id = Number($("pId").value);
    const old = id ? products.find(p => p.id === id) : null;
    const image = $("pImage").value.trim();

    const data = {
        name: name,
        category: $("pCategory").value,
        price: Math.round(price),
        stock: stock,
        description: description,
        bestSeller: $("pBest").checked,
        isNew: $("pNew").checked,
        images: image ? [image].concat(old ? old.images.slice(1) : []) : []
    };

    if (old) {
        Object.assign(old, data);
    } else {
        products.push({ id: Math.max(0, ...products.map(p => p.id)) + 1, ...data });
    }

    saveProducts(products);
    $("productDialog").close();
    renderAll();
    showToast(old ? "Product updated." : "Product added.");
});

$("productRows").addEventListener("click", event => {
    const edit = event.target.closest(".edit");
    const del = event.target.closest(".delete");

    if (edit) {
        openProductDialog(products.find(p => p.id === Number(edit.dataset.id)));
    }

    if (del) {
        const product = products.find(p => p.id === Number(del.dataset.id));
        if (product && confirm('Delete "' + product.name + '"?')) {
            saveProducts(products.filter(p => p.id !== product.id));
            renderAll();
            showToast("Product deleted.");
        }
    }
});

// Stock seedha table me badalna
$("productRows").addEventListener("change", event => {
    const input = event.target.closest(".stock-input");
    if (!input) return;

    const product = products.find(p => p.id === Number(input.dataset.id));
    const value = Math.floor(Number(input.value));

    if (!product || input.value === "" || value < 0) {
        showToast("Stock must be 0 or more.", true);
        renderProducts();
        return;
    }

    product.stock = value;
    saveProducts(products);
    renderAll();
    showToast("Stock updated.");
});

$("resetProductsBtn").addEventListener("click", () => {
    if (confirm("Reset all products to the original demo data? Your changes will be lost.")) {
        resetProducts();
        renderAll();
        showToast("Products reset.");
    }
});

// ---------- Orders ----------
function adminOrderHTML(order) {
    const items = order.items.map(item => `
        <div class="order-line">
            <span>${item.name} × ${item.qty}</span>
            <span>${formatPrice(item.price * item.qty)}</span>
        </div>`).join("");

    return `
        <details class="order-card" data-id="${order.id}">
            <summary>
                <div>
                    <strong>${order.id}</strong>
                    <span class="order-date">${fmtDate(order.date)} · ${order.customer.name}</span>
                </div>
                <span class="${statusClass(order.status)}">${order.status}</span>
                <strong class="order-total">${formatPrice(order.total)}</strong>
            </summary>

            <div class="order-body">
                ${items}
                ${order.discount ? `<div class="order-line"><span>Discount (${order.promo})</span><span>− ${formatPrice(order.discount)}</span></div>` : ""}
                <div class="order-line"><span>Delivery</span><span>${order.delivery === 0 ? "Free" : formatPrice(order.delivery)}</span></div>
                <div class="order-line order-line-total"><span>Total</span><span>${formatPrice(order.total)}</span></div>

                <p class="order-meta"><strong>Customer:</strong> ${order.customer.name}, ${order.customer.phone}${order.customer.email ? ", " + order.customer.email : ""}</p>
                <p class="order-meta"><strong>Address:</strong> ${order.customer.address}, ${order.customer.city}</p>
                ${order.customer.notes ? `<p class="order-meta"><strong>Notes:</strong> ${order.customer.notes}</p>` : ""}
                <p class="order-meta"><strong>Payment:</strong> ${order.payment}</p>

                <label class="status-row">Order status
                    <select class="status-select" data-id="${order.id}">
                        ${STATUSES.map(s => `<option ${s === order.status ? "selected" : ""}>${s}</option>`).join("")}
                    </select>
                </label>
            </div>
        </details>`;
}

function renderOrders() {
    const orders = getOrders();
    const openIds = [...$("ordersList").querySelectorAll("details[open]")].map(d => d.dataset.id);

    $("ordersList").innerHTML = orders.map(adminOrderHTML).join("");
    $("noOrders").hidden = orders.length > 0;

    $("ordersList").querySelectorAll("details").forEach(d => {
        if (openIds.includes(d.dataset.id)) d.open = true;
    });
}

// Cancel karne par stock wapas, cancel hata'ne par dobara kam
function adjustStock(order, direction) {
    order.items.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (product) product.stock = Math.max(0, product.stock + direction * item.qty);
    });
    saveProducts(products);
}

$("ordersList").addEventListener("change", event => {
    const select = event.target.closest(".status-select");
    if (!select) return;

    const orders = getOrders();
    const order = orders.find(o => o.id === select.dataset.id);
    if (!order) return;

    const before = order.status;
    const after = select.value;

    if (after === "Cancelled" && before !== "Cancelled") adjustStock(order, +1);
    if (before === "Cancelled" && after !== "Cancelled") adjustStock(order, -1);

    order.status = after;

    try {
        localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch (error) {
        /* ignore */
    }

    renderAll();
    showToast("Order " + order.id + " is now " + after + ".");
});

// ---------- Tabs ----------
document.querySelectorAll(".admin-tab").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".admin-tab").forEach(b => b.classList.remove("active"));
        button.classList.add("active");

        ["overview", "products", "orders"].forEach(name => {
            $("tab-" + name).hidden = name !== button.dataset.tab;
        });
    });
});

function renderAll() {
    renderOverview();
    renderProducts();
    renderOrders();
}

$("logoutBtn").addEventListener("click", () => {
    logoutUser();
    window.location.href = "login.html";
});

// ---------- Start ----------
if (!adminUser || adminUser.role !== "admin") {
    $("denied").hidden = false;
} else {
    $("adminApp").hidden = false;
    renderAll();
}