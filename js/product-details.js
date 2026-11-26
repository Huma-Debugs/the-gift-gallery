/* =========================
   THE GIFT GALLERY
   Product details page
   Needs products.js and cart.js loaded first.
========================= */

const menuToggle     = document.getElementById("menuToggle");
const navLinks       = document.getElementById("navLinks");
const detail         = document.getElementById("productDetail");
const relatedSection = document.getElementById("relatedSection");
const relatedGrid    = document.getElementById("relatedGrid");

// URL se product ki id lete hain: product-details.html?id=5
const productId = new URLSearchParams(window.location.search).get("id");
const product = getProductById(productId);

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

// ---------- Product ----------
function renderProduct() {
    if (!product) {
        detail.innerHTML = `
            <div class="empty-state">
                <h3>Product not found</h3>
                <p>This gift may have been removed or the link is incorrect.</p>
                <a href="shop.html" class="primary-btn">Back to Shop</a>
            </div>`;
        relatedSection.hidden = true;
        return;
    }

    document.title = product.name + " | The Gift Gallery";
    document.getElementById("crumbName").textContent = product.name;

    const images = product.images.length ? product.images : [getProductImage(product)];
    const availability = getAvailability(product);
    const soldOut = product.stock <= 0;
    const availabilityClass = soldOut ? "out" : product.stock <= 5 ? "low" : "in";

    detail.innerHTML = `
        <div class="detail-layout">

            <div class="gallery">
                <div class="gallery-main">
                    <img id="mainImage" src="${images[0]}" alt="${product.name}"
                         onerror="this.onerror=null; this.src='${placeholderImage(product.category)}'">
                </div>
                ${images.length > 1 ? `
                <div class="thumbs">
                    ${images.map((src, i) => `
                        <button type="button" class="thumb ${i === 0 ? "active" : ""}" data-src="${src}" aria-label="Show image ${i + 1}">
                            <img src="${src}" alt="">
                        </button>`).join("")}
                </div>` : ""}
            </div>

            <div class="detail-info">
                <p class="eyebrow">${product.category}</p>
                <h1>${product.name}</h1>
                <p class="detail-price">${formatPrice(product.price)}</p>
                <p class="availability availability-${availabilityClass}">
                    ${availability}${availabilityClass === "low" ? " (only " + product.stock + " left)" : ""}
                </p>

                <p class="detail-description">${product.description}</p>

                <div class="qty-row">
                    <span class="filter-label">Quantity</span>
                    <div class="qty-box">
                        <button type="button" id="qtyMinus" aria-label="Decrease quantity" ${soldOut ? "disabled" : ""}>−</button>
                        <input type="number" id="qtyInput" value="1" min="1" max="${product.stock}" aria-label="Quantity" ${soldOut ? "disabled" : ""}>
                        <button type="button" id="qtyPlus" aria-label="Increase quantity" ${soldOut ? "disabled" : ""}>+</button>
                    </div>
                </div>

                <div class="detail-actions">
                    <button type="button" class="primary-btn" id="addToBag" ${soldOut ? "disabled" : ""}>
                        ${soldOut ? "Out of Stock" : "Add to Bag"}
                    </button>
                    <a href="cart.html" class="secondary-btn">View Bag</a>
                </div>

                <ul class="detail-perks">
                    <li>🎀 Free gift wrapping on every order</li>
                    <li>🚚 Free delivery on orders over Rs. 5,000</li>
                    <li>💳 Cash on delivery available</li>
                </ul>
            </div>

        </div>`;

    setupGallery();
    setupQuantity();
    addGalleryThumbs();
}

function setupGallery() {
    const mainImage = document.getElementById("mainImage");

    detail.querySelectorAll(".thumb").forEach(thumb => {
        thumb.addEventListener("click", () => {
            mainImage.src = thumb.dataset.src;
            detail.querySelectorAll(".thumb").forEach(t => t.classList.remove("active"));
            thumb.classList.add("active");
        });
    });
}
// Gallery ke thumbnails: slug-2.jpg, slug-3.jpg ... jo folder me hon wo khud dikhein
function addGalleryThumbs() {
    if (product.images.length > 0) return;   // images haath se di hon to yahan kuch nahi karna

    findProductImages(product).then(found => {
        if (found.length < 2) return;

        document.querySelector(".gallery").insertAdjacentHTML("beforeend", `
            <div class="thumbs">
                ${found.map((src, i) => `
                    <button type="button" class="thumb ${i === 0 ? "active" : ""}" data-src="${src}" aria-label="Show image ${i + 1}">
                        <img src="${src}" alt="">
                    </button>`).join("")}
            </div>`);

        setupGallery();
    });
}

function setupQuantity() {
    const qtyInput = document.getElementById("qtyInput");
    const addButton = document.getElementById("addToBag");

    function clampQty() {
        let value = Number(qtyInput.value) || 1;
        value = Math.max(1, Math.min(value, product.stock));
        qtyInput.value = value;
        return value;
    }

    document.getElementById("qtyMinus").addEventListener("click", () => {
        qtyInput.value = Number(qtyInput.value) - 1;
        clampQty();
    });

    document.getElementById("qtyPlus").addEventListener("click", () => {
        qtyInput.value = Number(qtyInput.value) + 1;
        clampQty();
    });

    qtyInput.addEventListener("change", clampQty);

    addButton.addEventListener("click", () => {
        const result = addToCart(product.id, clampQty());
        showToast(result.message, !result.ok);
    });
}

// ---------- Related products ----------
function renderRelated() {
    if (!product) return;

    const related = products
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, 4);

    if (related.length === 0) {
        relatedSection.hidden = true;
        return;
    }

    relatedGrid.innerHTML = related.map(p => `
        <article class="product-card">
            <a class="product-image" href="product-details.html?id=${p.id}">
                <img src="${getProductImage(p)}" alt="${p.name}" loading="lazy"
                     onerror="this.onerror=null; this.src='${placeholderImage(p.category)}'">
            </a>
            <div class="product-info">
                <h3><a href="product-details.html?id=${p.id}">${p.name}</a></h3>
                <p class="product-category">${p.category}</p>
                <p class="product-price">${formatPrice(p.price)}</p>
                <a href="product-details.html?id=${p.id}" class="add-btn view-btn">View Details</a>
            </div>
        </article>`).join("");
}

// ---------- Mobile menu ----------
menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// ---------- Start ----------
renderProduct();
renderRelated();