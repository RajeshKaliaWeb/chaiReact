LOCAL INSTALLATION (WordPress + WooCommerce + React Vite)
1. Back up your existing src and vite.config.js. Replace them with the supplied files. Keep package.json and node_modules. Merge any extra Vite plugins you already use.
2. Copy wordpress/react-shop-account into your local WordPress wp-content/plugins folder (e.g. htdocs/reactwp/wp-content/plugins/react-shop-account). Activate React Shop Account in WP Admin > Plugins. This plugin requires WooCommerce.
3. WooCommerce > Settings > Payments: enable Cash on Delivery. Configure shipping zones/rates and publish simple products.
4. Restart npm run dev. Open http://localhost:5173/shop. Add a product, create an account (email and 12+ character password), confirm cart, enter address, calculate shipping, choose shipping rate, place COD order.
5. Verify the customer in Users and order in WooCommerce > Orders. The order customer should be the registered account, not guest. Test logout and a second customer for cart isolation.
The backend requires WordPress login cookies, WP REST nonce and WooCommerce Store API nonce. No consumer secrets or password storage in React. The plugin rejects guest cart/checkout requests and Cart-Token use on those endpoints. This affects other storefronts using those endpoints on the same WordPress installation. Local HTTP only; for production use HTTPS, configure trusted origins and reverse proxy, rate limiting, registration abuse protection, and review cookie settings. Not live-tested against your local backend. Existing checkout supports simple products only. Existing code uses trusted WordPress HTML.

Modern checkout: replace src; existing account plugin and Vite configuration unchanged. Calculate shipping before placing COD order. Live WordPress test required.

Cart update: per-product pending state, serialized add requests, route loader and responsive cart. Existing WordPress plugin unchanged.
