/* =========================
   THE GIFT GALLERY
   Navbar: Shop aur Products dropdown (saare pages par kaam karta hai)
   Ye file products.js ke BAAD load honi chahiye.
========================= */

(function () {
    const nav = document.getElementById("navLinks");
    if (!nav) return;

    // Shop ke link se pata chalta hai ke page root me hai ya pages folder me
    const shopLink = Array.from(nav.querySelectorAll("a")).find(link =>
        /(^|\/)shop\.html$/.test(link.getAttribute("href"))
    );
    if (!shopLink) return;

    const inRoot  = shopLink.getAttribute("href").startsWith("pages/");
    const pages   = inRoot ? "pages/" : "";
    const homeUrl = inRoot ? "index.html" : "../index.html";
    const shopUrl = pages + "shop.html";

    // Kaun sa link "active" dikhana hai
    const params = new URLSearchParams(window.location.search);
    const file   = window.location.pathname.split("/").pop() || "index.html";
    const quick  = ["best", "new", "under1500", "premium"].includes(params.get("filter"));

    const cur = flag => (flag ? ' aria-current="page"' : "");

    // Categories products.js se aati hain
    const categories = typeof categoryStyle !== "undefined"
        ? Object.keys(categoryStyle)
        : ["Birthday Gifts", "Flowers", "Chocolates & Hampers", "Customized Gifts", "Jewelry", "Accessories", "Greeting Cards"];

    function item(href, text, cls) {
        return `<a href="${href}" role="menuitem"${cls ? ` class="${cls}"` : ""}>${text}</a>`;
    }

    function dropdown(label, href, isCurrent, linksHTML) {
        return `
            <div class="has-dropdown">
                <a href="${href}" class="nav-parent"${cur(isCurrent)}>${label}</a>
                <button type="button" class="dropdown-toggle" aria-label="Show ${label} menu" aria-expanded="false" aria-haspopup="true">▾</button>
                <div class="dropdown-menu" role="menu">${linksHTML}</div>
            </div>`;
    }

    // Shop menu: All Products + 7 categories
    const shopMenu =
        item(shopUrl, "🛍️ All Products", "menu-all menu-top") +
        categories.map(name => {
            const emoji = (typeof categoryStyle !== "undefined" && categoryStyle[name]) ? categoryStyle[name].emoji : "🎁";
            return item(shopUrl + "?category=" + encodeURIComponent(name), emoji + " " + name.replace("&", "&amp;"));
        }).join("");

    // Products menu
    const productsMenu =
        item(shopUrl + "?filter=best",      "⭐ Best Sellers") +
        item(shopUrl + "?filter=new",       "✨ New Arrivals") +
        item(shopUrl + "?filter=under1500", "💰 Under Rs. 1,500") +
        item(shopUrl + "?filter=premium",   "💎 Premium (Rs. 3,000 and above)") +
        item(shopUrl,                       "🛍️ All Products", "menu-all menu-bottom");

    nav.innerHTML =
        `<a href="${homeUrl}"${cur(file === "index.html")}>Home</a>` +
        dropdown("Shop", shopUrl, file === "shop.html" && !quick, shopMenu) +
        dropdown("Products", shopUrl, file === "shop.html" && quick, productsMenu) +
        `<a href="${pages}about.html"${cur(file === "about.html")}>Our Story</a>` +
        `<a href="${pages}contact.html"${cur(file === "contact.html")}>Contact</a>`;

    // ---------- Dropdown kholna aur band karna ----------
    const wrappers = Array.from(nav.querySelectorAll(".has-dropdown"));

    function setOpen(wrapper, isOpen) {
        wrapper.classList.toggle("open", isOpen);
        wrapper.querySelector(".dropdown-toggle").setAttribute("aria-expanded", isOpen);
    }

    function closeAll(except) {
        wrappers.forEach(wrapper => {
            if (wrapper !== except) setOpen(wrapper, false);
        });
    }

    wrappers.forEach(wrapper => {
        wrapper.querySelector(".dropdown-toggle").addEventListener("click", event => {
            event.stopPropagation();
            closeAll(wrapper);
            setOpen(wrapper, !wrapper.classList.contains("open"));
        });
    });

    document.addEventListener("click", event => {
        if (!nav.contains(event.target)) closeAll(null);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeAll(null);
            if (document.activeElement) document.activeElement.blur();
        }
    });
})();

/* =========================
   THE GIFT GALLERY
   Logo (har page ke header aur footer me khud lag jata hai) + favicon
========================= */

(function () {
    const tagline = "Make every moment special";

    function logoSVG(uid) {
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
            <defs><linearGradient id="ggGrad${uid}" x1="8" y1="6" x2="56" y2="60" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d49aa2"/><stop offset="1" stop-color="#9a5f68"/></linearGradient></defs>
            <circle cx="32" cy="32" r="30" fill="url(#ggGrad${uid})"/>
            <circle cx="32" cy="32" r="26.5" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1"/>
            <rect x="17" y="30" width="30" height="19" rx="3" fill="#fff"/>
            <rect x="14" y="24" width="36" height="8" rx="3" fill="#fbe4e6"/>
            <rect x="29" y="24" width="6" height="25" fill="#b77b83"/>
            <path d="M32 24C26 11 14 15 20 22C23 25.5 29 24.5 32 24Z" fill="#fff8f3"/>
            <path d="M32 24C38 11 50 15 44 22C41 25.5 35 24.5 32 24Z" fill="#fff8f3"/>
            <circle cx="32" cy="24" r="3.2" fill="#efcdd1"/>
            <path d="M51 12l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#fff"/>
        </svg>`;
    }

    // "The" ke liye script font
    if (!document.querySelector('link[href*="Great+Vibes"]')) {
        const font = document.createElement("link");
        font.rel = "stylesheet";
        font.href = "https://fonts.googleapis.com/css2?family=Great+Vibes&family=Dancing+Script:wght@600;700&family=Cormorant+Garamond:wght@500;600;700&display=swap";
        document.head.appendChild(font);
    }

    // Browser tab ka chhota icon (favicon)
    if (!document.querySelector('link[rel="icon"]')) {
        const icon = document.createElement("link");
        icon.rel = "icon";
        icon.type = "image/svg+xml";
        icon.href = "data:image/svg+xml," + encodeURIComponent(logoSVG("Fav"));
        document.head.appendChild(icon);
    }

    // Har logo link me naya logo lagao
    document.querySelectorAll("a.logo").forEach((link, index) => {
        link.setAttribute("aria-label", "The Gift Gallery - home");
        link.innerHTML =
            `<span class="logo-mark">${logoSVG(index)}</span>` +
            `<span class="logo-text">` +
                `<span class="logo-the">The</span>` +
                `<span class="logo-name">Gift <em>Gallery</em></span>` +
                `<span class="logo-tag">${tagline}</span>` +
            `</span>`;
    });
})();


/* =========================
   THE GIFT GALLERY
   Footer: social links aur useful pages (har page ke footer me khud lagte hain)
========================= */

(function () {
    const footerContent = document.querySelector(".footer-content");
    if (!footerContent || footerContent.querySelector(".social-links")) return;

    // Page root me hai ya pages folder me, ye Shop ke link se pata chalta hai
    const shopLink = footerContent.querySelector('a[href$="shop.html"]');
    const prefix = shopLink ? shopLink.getAttribute("href").replace("shop.html", "") : "";

    // Useful pages Explore list me
    const exploreList = footerContent.querySelector(".footer-links");
    if (exploreList) {
        exploreList.insertAdjacentHTML("beforeend",
            `<a href="${prefix}account.html">My Account</a>` +
            `<a href="${prefix}cart.html">Shopping Bag</a>`);
    }

    // Social links (apne asal links baad me yahan likh dein)
    const socials = [
        {
            name: "Instagram",
            url: "https://www.instagram.com/",
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>'
        },
        {
            name: "Facebook",
            url: "https://www.facebook.com/",
            icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.7V13h2.7v8h3.1z"/></svg>'
        },
        {
            name: "WhatsApp",
            url: "https://wa.me/",
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1 1 21 11.5z"/></svg>'
        }
    ];

    const links = socials.map(item =>
        `<a href="${item.url}" target="_blank" rel="noopener noreferrer" aria-label="${item.name}" title="${item.name}">${item.icon}</a>`
    ).join("");

    footerContent.firstElementChild.insertAdjacentHTML("beforeend",
        `<div class="social-links"><p class="social-title">Follow us</p><div class="social-row">${links}</div></div>`);
})();