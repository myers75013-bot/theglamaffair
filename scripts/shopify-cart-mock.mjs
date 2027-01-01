import assert from 'node:assert/strict'

const store = new Map()
globalThis.localStorage = {
  getItem(key) {
    return store.has(key) ? store.get(key) : null
  },
  setItem(key, value) {
    store.set(key, String(value))
  },
  removeItem(key) {
    store.delete(key)
  },
}

const assigned = []
globalThis.window = {
  location: {
    assign(url) {
      assigned.push(url)
    },
  },
}

const {
  CART_KEY,
  cartCreate,
  cartLinesAdd,
  cartLinesRemove,
  cartLinesUpdate,
  startCheckout,
} = await import('../src/lib/shopifyCart.ts')

const mockConfig = {
  domain: 'mock.shop',
  token: 'public',
  apiVersion: '2026-10',
}

async function mockVariantIds() {
  const response = await fetch('https://mock.shop/api/2026-10/graphql.json', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: `{ products(first: 1) { nodes { variants(first: 2) { nodes { id availableForSale } } } } }`,
    }),
  })
  const body = await response.json()
  const variants = body.data.products.nodes[0].variants.nodes.filter((variant) => variant.availableForSale)
  assert.equal(variants.length >= 2, true, 'mock.shop needs two available variants')
  return variants.map((variant) => variant.id)
}

await assert.rejects(
  () =>
    startCheckout([
      {
        id: 'slides-small',
        sku: 'SLIDES-S',
        quantity: 1,
        priceCents: 1000,
        shopifyVariantId: 'gid://shopify/ProductVariant/1',
      },
    ]),
  (error) => error instanceof Error && error.message === 'checkout disabled',
)
console.log('PASS startCheckout throws checkout disabled while the flag is off')

const [firstVariant, secondVariant] = await mockVariantIds()
console.log(`variants ${firstVariant} ${secondVariant}`)

const created = await cartCreate([{ merchandiseId: firstVariant, quantity: 1 }], mockConfig)
assert.match(created.id, /^gid:\/\/shopify\/Cart\//)
assert.equal(created.lines.length, 1)
assert.equal(created.lines[0].merchandiseId, firstVariant)
assert.equal(created.lines[0].quantity, 1)
assert.equal(localStorage.getItem(CART_KEY), created.id)
assert.match(created.checkoutUrl, /^https:\/\//)
console.log(`PASS cartCreate ${created.id}`)
console.log(`checkoutUrl ${created.checkoutUrl}`)

const added = await cartLinesAdd(created.id, [{ merchandiseId: secondVariant, quantity: 1 }], mockConfig)
assert.equal(added.lines.length, 2)
const addedLine = added.lines.find((line) => line.merchandiseId === secondVariant)
assert.ok(addedLine)
assert.equal(addedLine.quantity, 1)
console.log(`PASS cartLinesAdd ${addedLine.id}`)

const updated = await cartLinesUpdate(added.id, [{ id: addedLine.id, quantity: 2 }], mockConfig)
const updatedLine = updated.lines.find((line) => line.id === addedLine.id)
assert.ok(updatedLine)
assert.equal(updatedLine.quantity, 2)
assert.match(updated.checkoutUrl, /^https:\/\//)
console.log(`PASS cartLinesUpdate quantity ${updatedLine.quantity}`)
console.log(`checkoutUrl ${updated.checkoutUrl}`)

const removed = await cartLinesRemove(updated.id, [addedLine.id], mockConfig)
assert.equal(removed.lines.length, 1)
assert.equal(removed.lines[0].merchandiseId, firstVariant)
console.log(`PASS cartLinesRemove remaining ${removed.lines.length}`)

console.log('mock.shop cart test passed')
