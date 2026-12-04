# 🇷🇼 Isoko — Rwanda's Online Market

Isoko is a modern online grocery shopping application built with React and Redux Toolkit. It allows users to browse products, search and sort items, manage a shopping cart, apply discount coupons, and calculate order totals.

## Features

- **Product Listing:** Fetches grocery products from the DummyJSON API.
- **Search and Filtering:** Search products by name and filter by category.
- **Sorting:** Sort products by price and name.
- **Shopping Cart:** Add, remove, and update product quantities.
- **Stock Management:** Displays stock availability and prevents adding quantities beyond available stock.
- **Coupon System:** Supports `MURAKOZE10`, `MURAKAZE10`, and `ISOKO20`.
- **Order Summary:** Automatically calculates subtotal, discounts, delivery fees, and total.
- **Free Delivery:** Free delivery on orders of $50 or more.
- **Currency Display:** Displays prices in Rwandan Francs (RWF).
- **Cart Persistence:** Saves cart information in localStorage.
- **Responsive Design:** Built with Tailwind CSS.
- **Accessible Cart Drawer:** Supports keyboard interaction and screen-reader-friendly labels.
- **Automated Testing:** Includes unit tests using Vitest.

## Technologies Used

- React
- Vite
- Redux Toolkit
- React Redux
- TanStack Query
- Axios
- Tailwind CSS
- JavaScript
- Vitest
- ESLint

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/FlaviaNdahiro/isoko-redux-cart.git
```

Navigate into the project:

```bash
cd isoko-redux-cart
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the production application |
| `npm run preview` | Previews the production build |
| `npm run lint` | Checks code quality with ESLint |
| `npm run test` | Runs tests in watch mode |
| `npm run test:run` | Runs all tests once |

## API

Product data is retrieved from the [DummyJSON API](https://dummyjson.com/docs/products).

## Project Structure

```text
src/
├── app/
│   ├── store.js
│   └── cartStorage.js
├── features/
│   ├── cart/
│   │   ├── CartDrawer.jsx
│   │   ├── CartItem.jsx
│   │   ├── CartSummary.jsx
│   │   └── cartSlice.js
│   ├── products/
│   └── ui/
├── App.jsx
└── main.jsx
```

## Testing

Run the automated test suite:

```bash
npm run test:run
```

The project includes tests for cart functionality, cart persistence, product utilities, coupons, and order calculations.

## Author

**Flavia Ndahiro**

GitHub: [FlaviaNdahiro](https://github.com/FlaviaNdahiro)

---

© 2026 Isoko Rwanda. All rights reserved.
