/* =========================
   THE GIFT GALLERY
   Common code: mobile menu
========================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}

// ---------- Photos: extension khud dhoondo (data-base wali images ke liye) ----------
const PHOTO_TYPES = ["jpg", "jpeg", "png", "webp", "avif"];

document.querySelectorAll("img[data-base]").forEach(img => {
    let index = 0;

    function tryNext() {
        index++;

        if (index < PHOTO_TYPES.length) {
            img.src = img.dataset.base + "." + PHOTO_TYPES[index];
        } else {
            img.removeEventListener("error", tryNext);
            img.parentElement.classList.add("no-photo");
        }
    }

    img.addEventListener("error", tryNext);

    // Agar page load hone se pehle hi image fail ho chuki ho
    if (img.complete && img.naturalWidth === 0) tryNext();
});