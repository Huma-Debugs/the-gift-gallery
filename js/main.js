/* =========================
   THE GIFT GALLERY
   Homepage JavaScript
   Needs products.js and cart.js loaded first.
========================= */

const menuToggle   = document.getElementById("menuToggle");
const navLinks     = document.getElementById("navLinks");
const bestGrid     = document.getElementById("bestGrid");
const arrivalsGrid = document.getElementById("arrivalsGrid");

// ---------- Images ----------
// Admin me image path "../assets/..." (pages folder ke hisab se) likha hota hai.
// Homepage root me hai, is liye "../" hata dete hain.
function imageFor(product) {
    const src = getProductImage(product);
    return src.startsWith("../") ? src.slice(3) : src;
}

// ---------- Product cards ----------
function cardHTML(product) {
    const soldOut = product.stock <= 0;
    let badge = "";

    if (soldOut)                 badge = '<span class="badge badge-out">Out of Stock</span>';
    else if (product.stock <= 5) badge = '<span class="badge badge-low">Low Stock</span>';
    else if (product.isNew)      badge = '<span class="badge badge-new">New</span>';
    else if (product.bestSeller) badge = '<span class="badge badge-best">Best Seller</span>';

    const link = "pages/product-details.html?id=" + product.id;

    return `
        <article class="product-card">
            <a class="product-image" href="${link}">
                <img src="${imageFor(product)}" alt="${product.name}" loading="lazy"
                     onerror="this.onerror=null; this.src='${placeholderImage(product.category)}'">
                ${badge}
            </a>
            <div class="product-info">
                <h3><a href="${link}">${product.name}</a></h3>
                <p class="product-category">${product.category}</p>
                <p class="product-price">${formatPrice(product.price)}</p>
                <button class="add-btn" data-id="${product.id}" ${soldOut ? "disabled" : ""}>
                    ${soldOut ? "Out of Stock" : "Add to Bag"}
                </button>
            </div>
        </article>`;
}

bestGrid.innerHTML = products.filter(p => p.bestSeller).slice(0, 8).map(cardHTML).join("");
arrivalsGrid.innerHTML = products.filter(p => p.isNew).slice(0, 4).map(cardHTML).join("");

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

// ---------- Add to Bag ----------
[bestGrid, arrivalsGrid].forEach(grid => {
    grid.addEventListener("click", event => {
        const button = event.target.closest(".add-btn");
        if (!button) return;

        const result = addToCart(button.dataset.id);
        showToast(result.message, !result.ok);
    });
});

// ---------- Shop by Category cards ----------
const categoryGrid = document.getElementById("categoryGrid");

// "Chocolates & Hampers" se "chocolates-hampers" banata hai (image ke naam ke liye)
function categorySlug(name) {
    return name.toLowerCase().replace(/&/g, "").replace(/\s+/g, " ").trim().replace(/ /g, "-");
}

categoryGrid.innerHTML = Object.keys(categoryStyle).map(name => `
    <a class="category-card" href="pages/shop.html?category=${encodeURIComponent(name)}">
        <img src="assets/images/categories/${categorySlug(name)}.jpg" alt="${name}" loading="lazy"
             onerror="this.onerror=null; this.src='${placeholderImage(name)}'">
        <h3>${name.replace("&", "&amp;")}</h3>
    </a>`).join("");

// ---------- Login hone par 👤 icon Account page par le jaye ----------
if (getSessionUser()) {
    const accountLink = document.getElementById("accountLink");
    accountLink.href = "pages/account.html";
    accountLink.setAttribute("aria-label", "My account");
}

// ---------- Mobile menu ----------
menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// ---------- Offer: promo code copy karna ----------
const copyCode = document.getElementById("copyCode");

if (copyCode) {
    copyCode.addEventListener("click", () => {
        const hint = document.getElementById("copyHint");

        function done() {
            hint.textContent = "Copied ✔";
            setTimeout(() => { hint.textContent = "Tap to copy"; }, 2000);
        }

        if (navigator.clipboard) {
            navigator.clipboard.writeText("GIFT15").then(done).catch(() => {
                hint.textContent = "Code: GIFT15";
            });
        } else {
            hint.textContent = "Code: GIFT15";
        }
    });
}

// ---------- Photos: extension khud dhoondo (data-base wali images ke liye) ----------
const photoTypes = ["jpg", "jpeg", "png", "webp", "avif"];

document.querySelectorAll("img[data-base]").forEach(img => {
    let index = 0;

    function tryNext() {
        index++;

        if (index < photoTypes.length) {
            img.src = img.dataset.base + "." + photoTypes[index];
        } else {
            img.removeEventListener("error", tryNext);
            img.parentElement.classList.add("no-photo");
        }
    }

    img.addEventListener("error", tryNext);

    // Agar page load hone se pehle hi image fail ho chuki ho
    if (img.complete && img.naturalWidth === 0) tryNext();
});

