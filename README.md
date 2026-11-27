# The Gift Gallery

An online gift and accessories store built with **HTML, CSS and vanilla JavaScript**.
Customers can browse gifts by category, add them to a bag, apply a promo code and place
a Cash on Delivery order. An admin dashboard manages products, stock and orders.

> **Note:** This is a front-end project. All data (users, products, orders) is stored in the
> browser (localStorage) for demo purposes. See [Limitations](#limitations).

- **Live demo:** https://huma-debugs.github.io/the-gift-gallery/
- **Author:** Huma Fiaz, Full Stack Developer Intern, Codneura
- **Email:** humabsit@gmail.com

## Screenshots

| Home | Shop |
|---|---|
| ![Home](screenshots/home.png) | ![Shop](screenshots/shop.png) |

| Product details | Cart and checkout |
|---|---|
| ![Product](screenshots/product.png) | ![Checkout](screenshots/checkout.png) |

| Admin dashboard | Mobile view |
|---|---|
| ![Admin](screenshots/admin.png) | ![Mobile](screenshots/mobile.png) |

## Features

**Customer**
- Product catalog with 7 categories and 24 products
- Search, category filter, price filter, in-stock filter and sorting
- Product detail page with image gallery, quantity selector and related products
- Shopping bag: add, remove, update quantity, subtotal, delivery fee, total
- Checkout with form validation and Cash on Delivery
- Promo code (`GIFT15` gives 15% off)
- Registration, login and logout with validation
- My Account: profile and order history with status
- Navbar dropdowns (Shop and Products), auto-playing hero slider, responsive design

**Admin**
- Dashboard overview: products, low stock, out of stock, orders, revenue
- Add, edit and delete products; update stock directly in the table
- View orders and update order status (Pending, Confirmed, Shipped, Delivered, Cancelled)
- Stock reduces on order and returns when an order is cancelled

## Requirements covered (Project 2: E-commerce)

| Requirement | Where |
|---|---|
| Catalog, categories, search and filters | `pages/shop.html`, `js/shop.js` |
| Product detail pages and image gallery | `pages/product-details.html` |
| Cart and checkout flow | `pages/cart.html`, `pages/checkout.html` |
| Registration, login, order history | `pages/login.html`, `register.html`, `account.html` |
| Admin: products, stock, orders | `pages/admin.html`, `js/admin.js` |
| Demo payment | Cash on Delivery at checkout |

## Technologies Used

HTML5, CSS3 (custom properties, grid, flexbox), JavaScript (ES6), localStorage, Git and GitHub, VS Code.

## Project Structure

```
The-Gift-Gallery/
├── index.html
├── pages/        shop, product-details, cart, checkout, login, register,
│                 account, admin, about, contact
├── css/          style.css, admin.css
├── js/           products.js, cart.js, auth.js, shop.js, checkout.js, admin.js ...
├── assets/       images (banners, categories, products), icons
└── database/     schema.sql (proposed database design)
```

## How to Run

1. Download or clone the repository.
2. Open the folder in VS Code.
3. Right click `index.html` and choose **Open with Live Server** (or just open it in a browser).

No installation or build step is needed.

## Demo Accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@giftgallery.com | admin123|
| Customer | Create one from the Register page | |

These are dummy credentials for demo only. Promo code: `GIFT15`.

## Limitations

- No real backend or database: data is saved in the browser, so it is not shared between
  devices or users, and it is not secure.
- Login and admin access are demo only. Real authentication needs a server.
- Contact form and newsletter are for display and do not send messages.
- Payment is Cash on Delivery only, as a demo flow.

## Future Work

- Backend with Node.js (Express) or Django/Flask and a SQL database
  (a proposed schema is in `database/schema.sql`)
- Real authentication with hashed passwords and roles
- Image upload for products, email confirmation for orders

## Credits

- Photos: [Unsplash](https://unsplash.com), [Pexels](https://www.pexels.com) and
  [Pixabay](https://pixabay.com) (free to use)
- Fonts: [Google Fonts](https://fonts.google.com): Playfair Display, DM Sans, Great Vibes,
  Dancing Script, Cormorant Garamond
- Logo: designed for this project (SVG)
- Product names, prices, reviews and customers are dummy data

## Author

**Huma Fiaz**, Full Stack Developer Intern, Codneura
Email: humabsit@gmail.com
