# Sto Piato

A Greek food delivery storefront built with React. Browse sample local restaurants and category menus, add products to a demo cart, and try the checkout flow.

## Getting Started

Make sure Node.js and npm are installed.

```bash
npm install
npm start
```

Open the address shown by Vite in the terminal, usually `http://localhost:5173/`. In GitHub Codespaces, open the **Ports** tab and select **Open in Browser** for port `5173`.

Useful commands:

| Command | Description |
| --- | --- |
| `npm start` | Starts the development server, available through port forwarding. |
| `npm run dev` | Starts the development server. |
| `npm run build` | Creates the production build in the `dist/` directory. |
| `npm run preview` | Previews the production build after it has been built. |

## Features

- Browse 11 food categories, each with 10 sample products.
- View a short description for every product.
- Filter products and restaurants by the selected category and search query.
- Filter restaurants by category, minimum rating, free delivery, and delivery time; sort by rating or speed.
- Add and remove restaurants from favorites.
- Open product details, request ingredient removals, select category-specific extras, and add preparation notes.
- Add products to the cart, update quantities, and view the subtotal.
- Demo checkout form with delivery details and payment method selection.
- Responsive layout for mobile and desktop.

## Product Images

Product and restaurant images use Unsplash by default. To use your own images, add them under `public/images/`. Vite serves files in `public` from the site root, so `public/images/products/pizza/margarita.webp` is referenced in the app as `/images/products/pizza/margarita.webp`.

An example folder layout:

```text
public/
└── images/
    ├── products/
    │   ├── pizza/
    │   ├── salads/
    │   ├── burgers/
    │   └── ...
    └── restaurants/
```

In `src/App.jsx`, replace entries in `productImages` with local paths. Keep each image list in the same order as its product names in `productMenus`; add 10 paths per category to give each of its 10 products a distinct image. Restaurant cover images can be set using the same paths in each restaurant's `image` field. The `imageUrl` helper passes local paths through and continues to support Unsplash photo IDs.

Use descriptive, lowercase filenames such as `margarita.webp` or `caesar-salad.webp`. Optimized WebP or JPEG images around 800 × 600 pixels are suitable for product cards.

## How It Works

The application starts from `index.html`, which contains the `#root` element. `src/main.jsx` creates the React root and renders the `App` component.

`src/App.jsx` contains the sample category menus, product descriptions, product and restaurant data, image mappings, and main page logic. `useState` stores selections such as the active category, search query, favorites, cart contents, product customizations, and checkout form. Selecting a category filters the products and restaurants. Product customizations are kept with the cart item; identical customizations share a quantity, while different customizations remain separate items. Ingredients to remove and extra ingredients are selected from category-specific checkboxes; preparation notes are entered per product.

`src/styles.css` contains the styles, responsive breakpoints, and animations. `package.json` defines the dependencies and available npm commands.

## Project Structure

```text
.
├── index.html
├── package.json
├── public
│   └── images          # Optional local product and restaurant images
└── src
    ├── App.jsx
    ├── main.jsx
    └── styles.css
```

## Current Limitations

This is a frontend demo. Restaurant listings, products, and prices are sample data. Checkout displays a demo confirmation but does not submit a real order or charge a payment method. There is no backend, user authentication, or payment processing yet. Unsplash images and fonts are loaded from external services; replacing images with local files avoids the external image dependency.

To share the application with recruiters through a public link, deploy it to a hosting service such as Vercel or Netlify. `npm start` runs the application locally or in Codespaces, but does not create a public website by itself.