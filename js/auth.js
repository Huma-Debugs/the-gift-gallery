/* =========================
   THE GIFT GALLERY
   Login and Register (DEMO, localStorage based)
   Real security ke liye baad me backend chahiye.
========================= */

const USERS_KEY   = "giftGalleryUsers";
const SESSION_KEY = "giftGalleryCurrentUser";

// Login ke baad kis page par jana hai.
// Jab account.html aur admin.html ban jayen to yahan unke naam likh dena.
const AFTER_LOGIN_PAGE = "account.html";      // baad me: "account.html"
const AFTER_ADMIN_LOGIN_PAGE = "admin.html";
// ---------- Users ----------
function getUsers() {
    let users = [];
    try {
        users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch (error) {
        users = [];
    }

    // Demo admin account (admin page ke liye)
    if (!users.some(user => user.role === "admin")) {
        users.push({
            id: "admin",
            name: "Admin",
            email: "admin@giftgallery.com",
            phone: "",
            password: "admin123",
            role: "admin"
        });
    }

    return users;
}

function saveUsers(users) {
    try {
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    } catch (error) {
        /* storage band ho to bhi page chalta rahe */
    }
}

// ---------- Current user (session) ----------
function getCurrentUser() {
    try {
        return JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch (error) {
        return null;
    }
}

function setCurrentUser(user) {
    // Password session me save nahi karte
    const safeUser = { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role };
    try {
        localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
    } catch (error) {
        /* ignore */
    }
}

function logoutUser() {
    try {
        localStorage.removeItem(SESSION_KEY);
    } catch (error) {
        /* ignore */
    }
}

// ---------- Register and login ----------
function registerUser(data) {
    const email = data.email.toLowerCase();
    const users = getUsers();

    if (users.some(user => user.email === email)) {
        return { ok: false, message: "An account with this email already exists. Please login." };
    }

    const user = {
        id: "U" + Date.now(),
        name: data.name,
        email: email,
        phone: data.phone,
        password: data.password,
        role: "customer"
    };

    users.push(user);
    saveUsers(users);
    setCurrentUser(user);

    return { ok: true, user: user };
}

function loginUser(email, password) {
    const user = getUsers().find(u => u.email === email.toLowerCase() && u.password === password);

    if (!user) {
        return { ok: false, message: "Email or password is incorrect." };
    }

    setCurrentUser(user);
    return { ok: true, user: user };
}

// ---------- Page code (sirf login/register pages par chalta hai) ----------
const authForm = document.getElementById("authForm");

if (authForm) {
    const mode = authForm.dataset.mode;               // "login" ya "register"
    const messageBox = document.getElementById("formMessage");
    const fieldNames = mode === "register"
        ? ["fullName", "email", "phone", "password", "confirmPassword"]
        : ["email", "password"];

    const value = name => document.getElementById(name).value.trim();

    function setError(name, message) {
        document.getElementById(name + "Error").textContent = message;
        document.getElementById(name).classList.toggle("invalid", message !== "");
    }

    function showMessage(text, type) {
        messageBox.textContent = text;
        messageBox.className = "form-message " + type;
        messageBox.hidden = false;
    }

    function validate() {
        let valid = true;
        fieldNames.forEach(name => setError(name, ""));

        if (mode === "register" && value("fullName").length < 3) {
            setError("fullName", "Please enter your full name.");
            valid = false;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) {
            setError("email", "Please enter a valid email address.");
            valid = false;
        }

        if (mode === "register") {
            const phone = value("phone").replace(/[\s-]/g, "");
            if (phone !== "" && !/^(\+92|0)?3\d{9}$/.test(phone)) {
                setError("phone", "Enter a valid mobile number, e.g. 03001234567.");
                valid = false;
            }
        }

        const password = document.getElementById("password").value;

        if (mode === "register") {
            if (password.length < 6) {
                setError("password", "Password must be at least 6 characters.");
                valid = false;
            }
            if (document.getElementById("confirmPassword").value !== password) {
                setError("confirmPassword", "Passwords do not match.");
                valid = false;
            }
        } else if (password === "") {
            setError("password", "Please enter your password.");
            valid = false;
        }

        return valid;
    }

    authForm.addEventListener("submit", event => {
        event.preventDefault();
        messageBox.hidden = true;

        if (!validate()) {
            const firstInvalid = authForm.querySelector(".invalid");
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        const password = document.getElementById("password").value;
        let result;

        if (mode === "register") {
            result = registerUser({
                name: value("fullName"),
                email: value("email"),
                phone: value("phone"),
                password: password
            });
        } else {
            result = loginUser(value("email"), password);
        }

        if (!result.ok) {
            showMessage(result.message, "error");
            return;
        }

        const firstName = result.user.name.split(" ")[0];
        showMessage(
            mode === "register"
                ? "Account created! Welcome, " + firstName + "."
                : "Welcome back, " + firstName + "!",
            "success"
        );

        const target = result.user.role === "admin" ? AFTER_ADMIN_LOGIN_PAGE : AFTER_LOGIN_PAGE;
        setTimeout(() => { window.location.href = target; }, 1000);
    });

    // User jab theek karna shuru kare to error hat jaye
    fieldNames.forEach(name => {
        document.getElementById(name).addEventListener("input", () => setError(name, ""));
    });

    // Show password
    document.getElementById("showPassword").addEventListener("change", event => {
        const type = event.target.checked ? "text" : "password";
        document.getElementById("password").type = type;
        const confirm = document.getElementById("confirmPassword");
        if (confirm) confirm.type = type;
    });
}

// ---------- Mobile menu ----------
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}