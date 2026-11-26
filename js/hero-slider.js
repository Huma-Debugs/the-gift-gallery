/* =========================
   THE GIFT GALLERY
   Hero slider: website khulte hi photos khud badalti hain
========================= */

(function () {
    const slider = document.getElementById("heroSlider");
    if (!slider) return;

    const dotsBox = document.getElementById("heroDots");
    const DELAY = 4000;   // 4 second baad photo badlegi (tez ya dheere ke liye number badlein)

    function init() {
        // Jo photo load na hui ho (file na mili) usay hata do
        const slides = Array.from(slider.querySelectorAll(".hero-slide")).filter(img => {
            const ok = img.complete && img.naturalWidth > 0;
            if (!ok) img.remove();
            return ok;
        });

        if (slides.length === 0) {
            slider.classList.add("no-photo");
            dotsBox.hidden = true;
            return;
        }

        slides.forEach(s => s.classList.remove("active"));
        slides[0].classList.add("active");

        if (slides.length < 2) {
            dotsBox.hidden = true;
            return;
        }

        let current = 0;
        let timer = null;

        const dots = slides.map((slide, index) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "hero-dot" + (index === 0 ? " active" : "");
            dot.setAttribute("aria-label", "Show photo " + (index + 1));
            dot.addEventListener("click", () => {
                show(index);
                startAuto();   // dot dabane ke baad bhi slider dobara khud chalne lage
            });
            dotsBox.appendChild(dot);
            return dot;
        });

        function show(index) {
            current = index;
            slides.forEach((s, i) => s.classList.toggle("active", i === index));
            dots.forEach((d, i) => d.classList.toggle("active", i === index));
        }

        function startAuto() {
            clearInterval(timer);
            timer = setInterval(() => show((current + 1) % slides.length), DELAY);
        }

        startAuto();   // website khulte hi chalna shuru
    }

    if (document.readyState === "complete") init();
    else window.addEventListener("load", init);
})();