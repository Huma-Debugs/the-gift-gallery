/* =========================
   THE GIFT GALLERY
   Contact form (demo, message kahin bheja nahi jata)
========================= */

const contactForm = document.getElementById("contactForm");
const contactMessage = document.getElementById("contactMessage");
const contactFields = ["name", "email", "subject", "message"];

const val = id => document.getElementById(id).value.trim();

function setError(name, text) {
    document.getElementById(name + "Error").textContent = text;
    document.getElementById(name).classList.toggle("invalid", text !== "");
}

function validateContact() {
    let valid = true;
    contactFields.forEach(name => setError(name, ""));

    if (val("name").length < 3) {
        setError("name", "Please enter your name.");
        valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val("email"))) {
        setError("email", "Please enter a valid email address.");
        valid = false;
    }

    if (val("subject").length < 3) {
        setError("subject", "Please enter a subject.");
        valid = false;
    }

    if (val("message").length < 10) {
        setError("message", "Please write a message (at least 10 letters).");
        valid = false;
    }

    return valid;
}

contactForm.addEventListener("submit", event => {
    event.preventDefault();
    contactMessage.hidden = true;

    if (!validateContact()) {
        const firstInvalid = contactForm.querySelector(".invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
    }

    contactMessage.textContent = "Thank you, " + val("name").split(" ")[0] + "! We have received your message and will reply soon.";
    contactMessage.className = "form-message success";
    contactMessage.hidden = false;
    contactForm.reset();
});

// Jab user theek karna shuru kare to error hat jaye
contactFields.forEach(name => {
    document.getElementById(name).addEventListener("input", () => setError(name, ""));
});