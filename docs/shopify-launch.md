# Shopify dropship launch

Dropship checkout stays off until these steps are done. Shoppers see no Checkout button while `DROPSHIP_CHECKOUT_ENABLED` is false or the store domain and public token are empty.

1. Set the domain and public token. In `src/data/commerce.ts`, set `SHOPIFY_STORE_DOMAIN` to the store domain, such as `your-store.myshopify.com`, and set `SHOPIFY_STOREFRONT_PUBLIC_TOKEN` to the Storefront API public token. Use a public token only. Never use an Admin API token. Keep `SHOPIFY_API_VERSION` on a current stable version.
2. Add `https://<store>.myshopify.com` to the Render CSP `connect-src` directive, using the same store domain.
3. Flip the flag. Set `DROPSHIP_CHECKOUT_ENABLED` to `true`, then rebuild and deploy.
4. Place a test order from the Glam Bag Checkout button.
5. Refund that test order.
