# Furnicraft

**Furnicraft** is a modern React web application built with **Vite** that showcases home decor and furniture products. The app includes features such as product listing, search functionality, product details, and a wishlist.

---

## Table of Contents

- [Furnicraft](#furnicraft)
  - [Table of Contents](#table-of-contents)
  - [Features](#features)
  - [Tech Stack](#tech-stack)
  - [Project Structure](#project-structure)
  - [Getting Started](#getting-started)
    - [1. Clone the repository](#1-clone-the-repository)
    - [2. Install dependencies](#2-install-dependencies)
    - [3. Run the development server](#3-run-the-development-server)
  - [Routing Overview](#routing-overview)
  - [License](#license)

---

## Features

- Browse all furniture products on the home page.  
- View detailed information for each product.  
- Search for products by name.  
- Wishlist functionality to save favorite products.  
- Responsive layout with a consistent header and footer.  
- Error handling for invalid routes.

---

## Tech Stack

- **React** – For building UI components  
- **Vite** – Development and build tool for fast startup  
- **React Router** – For client-side routing  
- **React Toastify** – For notifications  
- **Custom Hooks** – For product data fetching (`useProduct`)  

---

## Project Structure

```
Furnicraft/
├─ src/
│  ├─ Components/       # Reusable components like Navbar, Footer, Banner, ProductCard
│  ├─ Hooks/            # Custom React hooks (useProduct)
│  ├─ Layouts/          # Layout components like MainRoot
│  ├─ Pages/            # Pages like Home, Products, Wishlist, Error
│  ├─ Routes/           # Application routing configuration
│  └─ index.css          # Global styles
├─ public/               # Public assets
├─ package.json           # Dependencies and scripts
├─ vite.config.js         # Vite configuration
└─ README.md             # Project documentation
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/pritom-dey1/Furnicraft.git
cd Furnicraft
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

The app should now be accessible at [http://localhost:5173](http://localhost:5173).

---

## Routing Overview

- `/` – Home page with product listing and banner.  
- `/Products` – Page showing all products with search functionality.  
- `/Card-details/:id` – Detailed view of a single product.  
- `/wishlist` – User's wishlist page.  
- Any other route – Displays a custom error page.

---

## License

**Furnicraft** is a React practice project.  
This project is licensed under the **MIT License**. You are free to use, modify, and distribute the code, as long as the original license and copyright notice are included.
