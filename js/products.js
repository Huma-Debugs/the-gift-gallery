/* =========================
   THE GIFT GALLERY
   Products data (shared by all pages)
========================= */

// images: [] khali hai to colour placeholder dikhega.
// Asal images ke liye path likhein. Pages folder wale pages ke liye "../" lagana zaroori hai:
//   images: ["../assets/images/products/rose-bouquet-1.jpg", "../assets/images/products/rose-bouquet-2.jpg"]
const defaultProducts = [
    { id: 1,  name: "Birthday Surprise Box",        category: "Birthday Gifts",       price: 2500, stock: 12, bestSeller: true,  isNew: false, images: [], description: "A cheerful surprise box with treats, a card and a small keepsake." },
    { id: 2,  name: "Balloon & Candle Party Set",   category: "Birthday Gifts",       price: 1800, stock: 20, bestSeller: false, isNew: false, images: [], description: "Balloons, candles and decorations to set up a perfect birthday corner." },
    { id: 3,  name: "Anniversary Gift Box",         category: "Birthday Gifts",       price: 4000, stock: 6,  bestSeller: true,  isNew: false, images: [], description: "A premium box made for anniversaries, packed with thoughtful extras." },
    { id: 4,  name: "Birthday Gift Set for Her",    category: "Birthday Gifts",       price: 3200, stock: 3,  bestSeller: false, isNew: true,  images: [], description: "A pretty set of small gifts wrapped together for her special day." },

    { id: 5,  name: "Luxury Rose Bouquet",          category: "Flowers",              price: 3000, stock: 10, bestSeller: true,  isNew: false, images: [], description: "Fresh roses hand-tied with soft wrapping and a ribbon." },
    { id: 6,  name: "Pastel Flower Basket",         category: "Flowers",              price: 2600, stock: 8,  bestSeller: false, isNew: false, images: [], description: "A soft pastel basket of seasonal flowers, ready to gift." },
    { id: 7,  name: "Everlasting Artificial Flowers", category: "Flowers",            price: 1900, stock: 15, bestSeller: false, isNew: false, images: [], description: "Lifelike artificial flowers that stay beautiful for years." },
    { id: 8,  name: "Mixed Seasonal Bouquet",       category: "Flowers",              price: 2400, stock: 0,  bestSeller: false, isNew: false, images: [], description: "A bright bouquet made from the best flowers of the season." },

    { id: 9,  name: "Chocolate Gift Hamper",        category: "Chocolates & Hampers", price: 2200, stock: 14, bestSeller: true,  isNew: false, images: [], description: "A hamper of assorted chocolates in a neat, giftable box." },
    { id: 10, name: "Sweet Treats Hamper",          category: "Chocolates & Hampers", price: 2900, stock: 9,  bestSeller: false, isNew: false, images: [], description: "Sweets, cookies and chocolates packed in a pretty basket." },
    { id: 11, name: "Premium Gift Basket",          category: "Chocolates & Hampers", price: 5000, stock: 5,  bestSeller: true,  isNew: true,  images: [], description: "Our most generous basket, full of premium treats and extras." },

    { id: 12, name: "Customized Photo Frame",       category: "Customized Gifts",     price: 1200, stock: 25, bestSeller: true,  isNew: false, images: [], description: "A frame printed with your favourite photo and a personal message." },
    { id: 13, name: "Personalized Mug",             category: "Customized Gifts",     price: 850,  stock: 40, bestSeller: true,  isNew: false, images: [], description: "A ceramic mug with a name or message of your choice." },
    { id: 14, name: "Name Engraved Keychain",       category: "Customized Gifts",     price: 600,  stock: 50, bestSeller: false, isNew: false, images: [], description: "A neat metal keychain engraved with any name." },
    { id: 15, name: "Custom Photo Cushion",         category: "Customized Gifts",     price: 1700, stock: 18, bestSeller: false, isNew: true,  images: [], description: "A soft cushion printed with a memory you love." },

    { id: 16, name: "Pearl Bracelet",               category: "Jewelry",              price: 1500, stock: 16, bestSeller: true,  isNew: false, images: [], description: "A delicate pearl bracelet that suits every outfit." },
    { id: 17, name: "Gold Plated Necklace",         category: "Jewelry",              price: 2800, stock: 7,  bestSeller: false, isNew: false, images: [], description: "A simple gold plated necklace for everyday elegance." },
    { id: 18, name: "Crystal Drop Earrings",        category: "Jewelry",              price: 1300, stock: 20, bestSeller: false, isNew: true,  images: [], description: "Sparkling drop earrings for parties and special evenings." },
    { id: 19, name: "Rose Gold Ring",               category: "Jewelry",              price: 1100, stock: 4,  bestSeller: false, isNew: false, images: [], description: "A slim rose gold ring with a soft, modern shine." },

    { id: 20, name: "Elegant Handbag",              category: "Accessories",          price: 3500, stock: 6,  bestSeller: true,  isNew: false, images: [], description: "A stylish handbag with a roomy inside and a soft finish." },
    { id: 21, name: "Leather Wallet for Women",     category: "Accessories",          price: 2100, stock: 12, bestSeller: false, isNew: false, images: [], description: "A compact wallet with card slots and a zipped coin pocket." },
    { id: 22, name: "Silk Hair Accessories Set",    category: "Accessories",          price: 950,  stock: 30, bestSeller: false, isNew: true,  images: [], description: "Silk scrunchies and clips in soft, matching colours." },

    { id: 23, name: "Handmade Greeting Card",       category: "Greeting Cards",       price: 350,  stock: 100, bestSeller: true, isNew: false, images: [], description: "A handmade card with space for your own message." },
    { id: 24, name: "Anniversary Card Set",         category: "Greeting Cards",       price: 600,  stock: 60, bestSeller: false, isNew: true,  images: [], description: "A set of three romantic cards for anniversaries and more." }
];

// ---------- Products ko browser me save karna (admin yahi badalta hai) ----------
const PRODUCTS_KEY = "giftGalleryProducts";

function loadProducts() {
    try {
        const saved = JSON.parse(localStorage.getItem(PRODUCTS_KEY));
        if (Array.isArray(saved) && saved.length) return saved;
    } catch (error) {
        /* purana ya kharab data ho to default products use honge */
    }
    return defaultProducts.map(product => ({ ...product }));
}

let products = loadProducts();

function saveProducts(list) {
    products = list;
    try {
        localStorage.setItem(PRODUCTS_KEY, JSON.stringify(list));
    } catch (error) {
        /* storage band ho to bhi page chalta rahe */
    }
}

function resetProducts() {
    try {
        localStorage.removeItem(PRODUCTS_KEY);
    } catch (error) {
        /* ignore */
    }
    products = loadProducts();
}
// ---------- Category colours and emoji (used for placeholder images) ----------
const categoryStyle = {
    "Birthday Gifts":       { emoji: "🎂", color: "#f7e4e4" },
    "Flowers":              { emoji: "💐", color: "#fbe9ef" },
    "Chocolates & Hampers": { emoji: "🍫", color: "#f3e4d8" },
    "Customized Gifts":     { emoji: "🎁", color: "#f9eadb" },
    "Jewelry":              { emoji: "💍", color: "#ece6f3" },
    "Accessories":          { emoji: "👜", color: "#e6eef3" },
    "Greeting Cards":       { emoji: "💌", color: "#f5e1e6" }
};

// ---------- Helper functions ----------
function formatPrice(amount) {
    return "Rs. " + amount.toLocaleString("en-PK");
}

function placeholderImage(category) {
    const s = categoryStyle[category] || { emoji: "🎁", color: "#f7e4e4" };
    const svg =
        `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="500">` +
        `<rect width="100%" height="100%" fill="${s.color}"/>` +
        `<text x="50%" y="54%" font-size="120" text-anchor="middle" dominant-baseline="middle">${s.emoji}</text>` +
        `</svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

// ---------- Product images (naam se khud dhoondti hain) ----------
// Image ka naam = product ke naam ka slug. Misal: "Luxury Rose Bouquet" -> luxury-rose-bouquet.jpg
// Zyada images: luxury-rose-bouquet-2.jpg, luxury-rose-bouquet-3.jpg ...
const PRODUCT_IMAGE_DIR = "../assets/images/products/";
const IMAGE_TYPES = ["jpg", "jpeg", "png", "webp", "avif"];

function productSlug(name) {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

// Agar admin ya products.js me images haath se likhi hon to wahi use hoti hain
function getProductImage(product, index = 0) {
    if (product.images[index]) return product.images[index];
    if (index === 0) return PRODUCT_IMAGE_DIR + productSlug(product.name) + ".jpg";
    return placeholderImage(product.category);
}

// Ek image ke liye saare extensions try karta hai (product details gallery ke liye)
function probeImage(base) {
    return new Promise(resolve => {
        let i = 0;
        const test = new Image();
        test.onload = () => resolve(base + "." + IMAGE_TYPES[i]);
        test.onerror = () => {
            i++;
            if (i < IMAGE_TYPES.length) test.src = base + "." + IMAGE_TYPES[i];
            else resolve(null);
        };
        test.src = base + "." + IMAGE_TYPES[0];
    });
}

function findProductImages(product) {
    const slug = productSlug(product.name);
    const bases = [slug, slug + "-2", slug + "-3", slug + "-4"].map(name => PRODUCT_IMAGE_DIR + name);
    return Promise.all(bases.map(probeImage)).then(list => list.filter(Boolean));
}

// Jab .jpg na mile to khud .jpeg, .png, .webp try karo (sab pages par)
document.addEventListener("error", function (event) {
    const img = event.target;
    if (!img || img.tagName !== "IMG") return;

    const match = (img.getAttribute("src") || "")
        .match(/^(.*?assets\/images\/products\/[^\/]+)\.(jpg|jpeg|png|webp|avif)$/i);
    if (!match) return;

    const next = IMAGE_TYPES.indexOf(match[2].toLowerCase()) + 1;
    if (next === 0 || next >= IMAGE_TYPES.length) return;   // sab try ho chuke: placeholder dikhega

    event.stopImmediatePropagation();
    img.src = match[1] + "." + IMAGE_TYPES[next];
}, true);

function getAvailability(product) {
    if (product.stock <= 0) return "Out of Stock";
    if (product.stock <= 5) return "Low Stock";
    return "In Stock";
}

function getProductById(id) {
    return products.find(product => product.id === Number(id));
}