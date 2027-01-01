import type { BagItem } from '../lib/bag'

/** Off until dropship checkout is ready. When false, the bag hides Checkout. */
export const DROPSHIP_CHECKOUT_ENABLED = false

export interface CheckoutItem {
  id: string
  sku: string
  quantity: number
  priceCents: number
  variant?: string
  shopifyVariantId?: string
}

/** Payment is not wired. Dropship checkout stays unavailable while the flag is off. */
export function startCheckout(items: CheckoutItem[]): never {
  void items
  throw new Error('checkout disabled')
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
