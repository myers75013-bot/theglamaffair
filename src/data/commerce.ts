import type { BagItem } from '../lib/bag'

/** Off until dropship checkout is ready. When false, the bag hides Checkout. */
export const DROPSHIP_CHECKOUT_ENABLED = false

/**
 * Shopify Storefront API. Public token only — never an Admin API token.
 * Leave the domain and token empty until launch. See docs/shopify-launch.md.
 */
export const SHOPIFY_STORE_DOMAIN = ''
export const SHOPIFY_STOREFRONT_PUBLIC_TOKEN = ''
export const SHOPIFY_API_VERSION = '2026-10'

export interface CheckoutItem {
  id: string
  sku: string
  quantity: number
  priceCents: number
  variant?: string
  shopifyVariantId?: string
}

export function checkoutItems(items: BagItem[]): CheckoutItem[] {
  return items
    .filter((item) => item.fulfillment === 'dropship' && item.sku && item.priceCents !== undefined)
    .map((item) => ({
      id: item.id,
      sku: item.sku as string,
      quantity: item.qty,
      priceCents: item.priceCents as number,
      variant: item.variant,
      shopifyVariantId: item.shopifyVariantId,
    }))
}
