# Atelier Noir — Requirements

## Product scope

- Premium ecommerce experience for a luxury fashion and lifestyle brand.
- Browse Women, Men, and Objects categories.
- Search products by name, category, subcategory, colour, or description.
- Filter by category and sort by featured, price, or product name.
- Product detail view with image gallery, description, details, sizes where applicable, wishlist, and add-to-bag.
- Cart with quantity controls, line removal, subtotal, delivery estimate, and checkout entry point.
- Wishlist that persists on the device.
- Checkout flow with delivery/payment readiness and order confirmation state.
- Customer account and order-management-ready surface with sign-in prompt and recent orders.
- Responsive mobile-first layout and accessible interactions.

## Quality bar

- Editorial, minimal, sophisticated visual language inspired by Apple, Zara, SSENSE, and premium Shopify storefronts.
- Realistic product names, descriptions, prices, and fashion/lifestyle imagery.
- No emojis, placeholder icons, decorative noise, or generic template patterns.
- Buttons, navigation, search, filters, cart, wishlist, product views, and checkout interactions must work.
- Use reusable components and local state that can later be connected to database, authentication, and Stripe without redesigning the UI.

## Platform notes

- Managed Webdev project using the web-db-user React/Express/tRPC/Drizzle starter.
- Server and database enabled for future persisted accounts, orders, inventory, and payment webhooks.
- Current front-end commerce interactions use localStorage so the preview is immediately usable without requiring customer credentials or payment secrets.
