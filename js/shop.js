/* =========================
   THE GIFT GALLERY
   Shop page: search, filters, sort
   Needs products.js and cart.js loaded first.
========================= */

// ---------- Elements ----------
const menuToggle     = document.getElementById("menuToggle");
const navLinks       = document.getElementById("navLinks");
const shopSearch     = document.getElementById("shopSearch");
const categoryFilter = document.getElementById("categoryFilter");
const minPrice       = document.getElementById("minPrice");
const maxPrice       = document.getElementById("maxPrice");
const inStockOnly    = document.getElementById("inStockOnly");
const sortSelect     = document.getElementById("sortSelect");
const clearButton    = document.getElementById("clearFilters");
const emptyReset     = document.getElementById("emptyReset");
const productGrid    = document.getElementById("productGrid");
const resultCount    = document.getElementById("resultCount");
const emptyState     = document.getElementById("emptyState");

// Navbar ke Products menu wale filters (Best Sellers aur New Arrivals)
const quickFilters = {
    best: { label: "Best Sellers", test: product => product.bestSeller },
    new:  { label: "New Arrivals", test: product => product.isNew }
};
let quickFilter = "";

// ---------- Filtering and sorting ----------
function getFilteredProducts() {
    const term = shopSearch.value.trim().toLowerCase();
    const category = categoryFilter.value;
    const min = minPrice.value === "" ? 0 : Number(minPrice.value);
    const max = maxPrice.value === "" ? Infinity : Number(maxPrice.value);

    const list = products.filter(product =>
        (category === "All" || product.category === category) &&
        (quickFilter === "" || quickFilters[quickFilter].test(product)) &&
        (product.name.toLowerCase().includes(term) ||
         product.category.toLowerCase().includes(term) ||
         product.description.toLowerCase().includes(term)) &&
        product.price >= min &&
        product.price <= max &&
        (!inStockOnly.checked || product.stock > 0)
    );

    switch (sortSelect.value) {
        case "price-low":  list.sort((a, b) => a.price - b.price); break;
        case "price-high": list.sort((a, b) => b.price - a.price); break;
        case "name":       list.sort((a, b) => a.name.localeCompare(b.name)); break;
        default:           list.sort((a, b) => Number(b.bestSeller) - Number(a.bestSeller));
    }

    return list;
}

// ---------- Rendering ----------
function getBadge(product) {
    if (product.stock <= 0) return { text: "Out of Stock", type: "out" };
    if (product.stock <= 5) return { text: "Low Stock", type: "low" };
    if (product.isNew)      return { text: "New", type: "new" };
    if (product.bestSeller) return { text: "Best Seller", type: "best" };
    return null;
}

function cardHTML(product) {
    const badge = getBadge(product);
    const soldOut = product.stock <= 0;

    return `
        <article class="product-card">
            <a class="product-image" href="product-details.html?id=${product.id}">
                <img src="${getProductImage(product)}"
                     alt="${product.name}"
                     loading="lazy"
                     onerror="this.onerror=null; this.src='${placeholderImage(product.category)}'">
                ${badge ? `<span class="badge badge-${badge.type}">${badge.text}</span>` : ""}
            </a>
            <div class="product-info">
                <h3><a href="product-details.html?id=${product.id}">${product.name}</a></h3>
                <p class="product-category">${product.category}</p>
                <p class="product-price">${formatPrice(product.price)}</p>
                <button class="add-btn" data-id="${product.id}" ${soldOut ? "disabled" : ""}>
                    ${soldOut ? "Out of Stock" : "Add to Bag"}
                </button>
            </div>
        </article>`;
}

function renderProducts() {
    const list = getFilteredProducts();

    productGrid.innerHTML = list.map(cardHTML).join("");
    productGrid.hidden = list.length === 0;
    emptyState.hidden = list.length > 0;

    const prefix = quickFilter ? quickFilters[quickFilter].label + ": " : "";

    resultCount.textContent = prefix +
        (list.length === products.length
            ? `Showing all ${list.length} products`
            : `Showing ${list.length} of ${products.length} products`);
}

function resetFilters() {
    quickFilter = "";
    shopSearch.value = "";
    categoryFilter.value = "All";
    minPrice.value = "";
    maxPrice.value = "";
    inStockOnly.checked = false;
    sortSelect.value = "featured";
    renderProducts();
}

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

// ---------- Events ----------
[shopSearch, minPrice, maxPrice].forEach(el => el.addEventListener("input", renderProducts));
[categoryFilter, inStockOnly, sortSelect].forEach(el => el.addEventListener("change", renderProducts));

clearButton.addEventListener("click", resetFilters);
emptyReset.addEventListener("click", resetFilters);

productGrid.addEventListener("click", event => {
    const button = event.target.closest(".add-btn");
    if (!button) return;

    const result = addToCart(button.dataset.id);
    showToast(result.message, !result.ok);
});

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// ---------- Start ----------
// shop.html?category=Flowers  ya  shop.html?filter=best wale links yahan lagte hain
const params = new URLSearchParams(window.location.search);
const urlCategory = params.get("category");
const urlFilter = params.get("filter");

if (urlCategory && [...categoryFilter.options].some(option => option.value === urlCategory)) {
    categoryFilter.value = urlCategory;
}

if (urlFilter === "best" || urlFilter === "new") quickFilter = urlFilter;
if (urlFilter === "under1500") maxPrice.value = 1499;
if (urlFilter === "premium") minPrice.value = 3000;

renderProducts();