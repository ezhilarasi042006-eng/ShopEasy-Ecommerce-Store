## Live Demo

Visit ShopEasy: https://shop-easy-ecommerce-store-hdwk.vercel.app/

# 🛍️ ShopEasy – E-Commerce Storefront

A responsive e-commerce storefront built using React and the Fake Store API. Users can browse products, search for items, filter by category, sort by price, view product details, and manage their shopping cart.

## 🚀 Features

- Display products dynamically from Fake Store API.
- Search products by keywords.
- Filter products by category.
- Sort products by price (Low to High and High to Low).
- View individual product details.
- Add products to the shopping cart.
- Increase or decrease product quantities.
- Remove products from the cart.
- Automatically calculate the grand total.
- Display live cart item count.
- Save cart data using Local Storage.
- Responsive design for desktop, tablet, and mobile.

## 🛠️ Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Fake Store API
- Vite
- Local Storage

## 📂 Project Structure

```text
ecommerce-store/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── ProductCard.jsx
│   ├── context/
│   │   └── CartContext.jsx
│   ├── hooks/
│   │   └── useProducts.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Cart.jsx
│   │   └── NotFound.jsx
│   ├── styles/
│   │   └── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate to the project folder:

```bash
cd ecommerce-store
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

## 🌐 API Used

Fake Store API: https://fakestoreapi.com/

The application fetches product information and category data from this API.

## 📱 Responsive Design

ShopEasy supports desktop, tablet, and mobile screen sizes.

## 👩‍💻 Developer

Developed as **Milestone Project 2 – E-Commerce Storefront (React)**.
