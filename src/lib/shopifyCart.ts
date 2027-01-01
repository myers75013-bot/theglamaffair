import {
  DROPSHIP_CHECKOUT_ENABLED,
  SHOPIFY_API_VERSION,
  SHOPIFY_STORE_DOMAIN,
  SHOPIFY_STOREFRONT_PUBLIC_TOKEN,
  type CheckoutItem,
} from '../data/commerce'

export const CART_KEY = 'ga:cart:v1'

const CHECKOUT_DISABLED = 'checkout disabled'
const CHECKOUT_FAILED = 'Checkout could not start. Please try again.'
const OUT_OF_STOCK = 'One or more items are out of stock. Update your Glam Bag and try again.'
const NOT_READY = 'These items are not ready for checkout yet.'

const DOMAIN_PATTERN = /^[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/i
const VARIANT_PATTERN = /^gid:\/\/shopify\/ProductVariant\/[A-Za-z0-9_-]+$/
const STOCK_CODES = new Set(['MERCHANDISE_OUT_OF_STOCK', 'MERCHANDISE_NOT_ENOUGH_STOCK'])

export interface ShopifyCartConfig {
  domain: string
  token: string
  apiVersion: string
}

export interface CartLineInput {
  merchandiseId: string
  quantity: number
}

export interface CartLineUpdateInput {
  id: string
  quantity: number
}

export interface ShopifyCartLine {
  id: string
  quantity: number
  merchandiseId: string
}

export interface ShopifyCart {
  id: string
  checkoutUrl: string
  lines: ShopifyCartLine[]
}

interface CartUserError {
  field?: string[] | null
  message: string
  code?: string | null
}

interface CartWarning {
  code?: string | null
  message: string
}

interface CartPayload {
  cart: {
    id: string
    checkoutUrl: string
    lines: {
      nodes: Array<{
        id: string
        quantity: number
        merchandise?: { id?: string } | null
      }>
    }
  } | null
  userErrors: CartUserError[]
  warnings: CartWarning[]
}

const CART_FIELDS = `
  id
  checkoutUrl
  lines(first: 100) {
    nodes {
      id
      quantity
      merchandise {
        ... on ProductVariant {
          id
        }
      }
    }
  }
`

export function productionCartConfig(): ShopifyCartConfig {
  return {
    domain: SHOPIFY_STORE_DOMAIN.trim(),
    token: SHOPIFY_STOREFRONT_PUBLIC_TOKEN.trim(),
    apiVersion: SHOPIFY_API_VERSION.trim(),
  }
}

export function dropshipCheckoutReady(config: ShopifyCartConfig = productionCartConfig()): boolean {
  return DROPSHIP_CHECKOUT_ENABLED && configIsComplete(config)
}

function configIsComplete(config: ShopifyCartConfig): boolean {
  return Boolean(config.domain && config.token && config.apiVersion && DOMAIN_PATTERN.test(config.domain))
}

function endpointFor(config: ShopifyCartConfig): string {
  if (!config.domain || !config.apiVersion || !DOMAIN_PATTERN.test(config.domain)) {
    throw new Error(CHECKOUT_DISABLED)
  }
  return `https://${config.domain}/api/${config.apiVersion}/graphql.json`
}

function readStoredCartId(): string | null {
  try {
    const value = localStorage.getItem(CART_KEY)
    return value && value.startsWith('gid://shopify/Cart/') ? value : null
  } catch {
    return null
  }
}

function storeCartId(id: string) {
  try {
    localStorage.setItem(CART_KEY, id)
  } catch {
    // Blocked storage should not stop checkout for this visit.
  }
}

function clearStoredCartId() {
  try {
    localStorage.removeItem(CART_KEY)
  } catch {
    // Ignore blocked storage.
  }
}

function friendlyCartError(userErrors: CartUserError[], warnings: CartWarning[]): Error {
  const stock =
    userErrors.some((error) => STOCK_CODES.has(error.code ?? '') || /stock|inventory|sold out|unavailable/i.test(error.message)) ||
    warnings.some((warning) => STOCK_CODES.has(warning.code ?? ''))
  return new Error(stock ? OUT_OF_STOCK : CHECKOUT_FAILED)
}

function normalizeCart(payload: CartPayload | null | undefined): ShopifyCart {
  if (!payload?.cart?.id || !payload.cart.checkoutUrl) {
    throw friendlyCartError(payload?.userErrors ?? [], payload?.warnings ?? [])
  }
  if ((payload.userErrors?.length ?? 0) > 0 || (payload.warnings ?? []).some((warning) => STOCK_CODES.has(warning.code ?? ''))) {
    throw friendlyCartError(payload.userErrors ?? [], payload.warnings ?? [])
  }
  return {
    id: payload.cart.id,
    checkoutUrl: payload.cart.checkoutUrl,
    lines: payload.cart.lines.nodes.map((line) => ({
      id: line.id,
      quantity: line.quantity,
      merchandiseId: line.merchandise?.id ?? '',
    })),
  }
}

async function storefront<T>(
  config: ShopifyCartConfig,
  query: string,
  variables: Record<string, unknown>,
): Promise<T> {
  let response: Response
  try {
    response = await fetch(endpointFor(config), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(config.token ? { 'X-Shopify-Storefront-Access-Token': config.token } : {}),
      },
      body: JSON.stringify({ query, variables }),
    })
  } catch {
    throw new Error(CHECKOUT_FAILED)
  }
  if (!response.ok) throw new Error(CHECKOUT_FAILED)
  let body: { data?: T; errors?: Array<{ message?: string }> }
  try {
    body = (await response.json()) as { data?: T; errors?: Array<{ message?: string }> }
  } catch {
    throw new Error(CHECKOUT_FAILED)
  }
  if (body.errors?.length || !body.data) throw new Error(CHECKOUT_FAILED)
  return body.data
}

export async function cartCreate(
  lines: CartLineInput[],
  config: ShopifyCartConfig = productionCartConfig(),
): Promise<ShopifyCart> {
  const data = await storefront<{ cartCreate: CartPayload }>(
    config,
    `mutation CartCreate($input: CartInput!) {
      cartCreate(input: $input) {
        cart { ${CART_FIELDS} }
        userErrors { field message code }
        warnings { code message }
      }
    }`,
    { input: { lines } },
  )
  const cart = normalizeCart(data.cartCreate)
  storeCartId(cart.id)
  return cart
}

export async function cartLinesAdd(
  cartId: string,
  lines: CartLineInput[],
  config: ShopifyCartConfig = productionCartConfig(),
): Promise<ShopifyCart> {
  const data = await storefront<{ cartLinesAdd: CartPayload }>(
    config,
    `mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart { ${CART_FIELDS} }
        userErrors { field message code }
        warnings { code message }
      }
    }`,
    { cartId, lines },
  )
  const cart = normalizeCart(data.cartLinesAdd)
  storeCartId(cart.id)
  return cart
}

export async function cartLinesUpdate(
  cartId: string,
  lines: CartLineUpdateInput[],
  config: ShopifyCartConfig = productionCartConfig(),
): Promise<ShopifyCart> {
  const data = await storefront<{ cartLinesUpdate: CartPayload }>(
    config,
    `mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) {
        cart { ${CART_FIELDS} }
        userErrors { field message code }
        warnings { code message }
      }
    }`,
    { cartId, lines },
  )
  const cart = normalizeCart(data.cartLinesUpdate)
  storeCartId(cart.id)
  return cart
}

export async function cartLinesRemove(
  cartId: string,
  lineIds: string[],
  config: ShopifyCartConfig = productionCartConfig(),
): Promise<ShopifyCart> {
  const data = await storefront<{ cartLinesRemove: CartPayload }>(
    config,
    `mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
        cart { ${CART_FIELDS} }
        userErrors { field message code }
        warnings { code message }
      }
    }`,
    { cartId, lineIds },
  )
  const cart = normalizeCart(data.cartLinesRemove)
  storeCartId(cart.id)
  return cart
}

async function readCart(cartId: string, config: ShopifyCartConfig): Promise<ShopifyCart | null> {
  const data = await storefront<{ cart: CartPayload['cart'] }>(
    config,
    `query Cart($id: ID!) {
      cart(id: $id) { ${CART_FIELDS} }
    }`,
    { id: cartId },
  )
  if (!data.cart?.id || !data.cart.checkoutUrl) return null
  return {
    id: data.cart.id,
    checkoutUrl: data.cart.checkoutUrl,
    lines: data.cart.lines.nodes.map((line) => ({
      id: line.id,
      quantity: line.quantity,
      merchandiseId: line.merchandise?.id ?? '',
    })),
  }
}

function checkoutLines(items: CheckoutItem[]): CartLineInput[] {
  const lines: CartLineInput[] = []
  for (const item of items) {
    const merchandiseId = item.shopifyVariantId?.trim() ?? ''
    if (!VARIANT_PATTERN.test(merchandiseId) || !Number.isInteger(item.quantity) || item.quantity < 1) {
      throw new Error(NOT_READY)
    }
    lines.push({ merchandiseId, quantity: item.quantity })
  }
  if (lines.length === 0) throw new Error(NOT_READY)
  return lines
}

async function syncCart(lines: CartLineInput[], config: ShopifyCartConfig): Promise<ShopifyCart> {
  const storedId = readStoredCartId()
  let cart = storedId ? await readCart(storedId, config).catch(() => null) : null
  if (!cart) {
    clearStoredCartId()
    return cartCreate(lines, config)
  }

  const wanted = new Map(lines.map((line) => [line.merchandiseId, line.quantity]))
  const removeIds = cart.lines.filter((line) => !wanted.has(line.merchandiseId)).map((line) => line.id)
  const updates = cart.lines
    .filter((line) => wanted.has(line.merchandiseId) && wanted.get(line.merchandiseId) !== line.quantity)
    .map((line) => ({ id: line.id, quantity: wanted.get(line.merchandiseId) as number }))
  const present = new Set(cart.lines.map((line) => line.merchandiseId))
  const additions = lines.filter((line) => !present.has(line.merchandiseId))

  if (removeIds.length) cart = await cartLinesRemove(cart.id, removeIds, config)
  if (updates.length) cart = await cartLinesUpdate(cart.id, updates, config)
  if (additions.length) cart = await cartLinesAdd(cart.id, additions, config)
  storeCartId(cart.id)
  return cart
}

/** Builds or updates the Shopify cart, then opens checkout in this tab. */
export async function startCheckout(
  items: CheckoutItem[],
  config: ShopifyCartConfig = productionCartConfig(),
): Promise<void> {
  if (!DROPSHIP_CHECKOUT_ENABLED || !configIsComplete(config)) {
    throw new Error(CHECKOUT_DISABLED)
  }
  const cart = await syncCart(checkoutLines(items), config)
  if (!cart.checkoutUrl.startsWith('https://')) throw new Error(CHECKOUT_FAILED)
  window.location.assign(cart.checkoutUrl)
}
