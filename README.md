# Shop Admin Dashboard

https://shop-sdmin-dashboard.vercel.app/

A responsive shop administration dashboard built with React and Vite. It uses sample product and order data to provide an overview of sales, inventory, and order statuses.

## Screenshots

### Dashboard

![Dashboard showing revenue, order and inventory summaries, and recent orders](screenshots/image.png)

### Products

![Products list and selected product details](screenshots/Screenshot%202026-12-08%20231716.png)

### Orders

![Orders list and selected order details](screenshots/Screenshot%202026-12-08%20231832.png)

## Features

- **Dashboard** shows revenue, total orders, pending orders, low-stock products, and breakdowns by order status and product category. Revenue excludes cancelled orders, and products with fewer than 10 units are counted as low stock.
- **Products** can be searched by name and filtered by category. Select a product to view its description, price, stock, and rating.
- **Orders** can be filtered by status. Select an order to view its items and change its status.
- The layout adapts to desktop and smaller screens.

## Getting started

Install Node.js and npm, then run the following from the project directory:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the app for production in `dist/` |
| `npm run preview` | Serve the production build locally |

## Project structure

```text
src/          App entry point, state, and styles
pages/        Dashboard, Products, and Orders views
components/   Shared navigation, cards, charts, and icons
public/api/   Sample product and order JSON data
```

## Data and persistence

The app loads sample data from `public/api/products.json` and `public/api/orders.json`. Order status changes are held in React state and update the dashboard while the app is open. Refreshing the page reloads the original JSON data.
