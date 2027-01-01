import {
  catalog,
  isDropshipSale,
  productUrl,
  recoveryGarments,
  type DropshipSale,
} from '../data/affiliates'
import { treatmentCenters } from '../data/centers'
import { directoryProviders } from '../data/providers'
import { treatments } from '../data/treatments'
import { consultHref, firstConsultHref } from './consult'

export const BAG_KEY = 'ga:bag:v1'
export const BAG_EVENT = 'ga:bag-change'
export const DROPSHIP_GROUP = 'One checkout with The Glam Affair'

const ID_PATTERN = /^[a-z0-9-]{1,80}$/
const MAX_IDS = 80
const MAX_QTY = 99

export interface BagLine {
  id: string
  qty: number
}

export interface BagItem {
  id: string
  brand: string
  group: string
  name: string
  priceLabel: string
  price: number | null
  image?: string
  imageAlt: string
  href: string
  ctaLabel: string
  fulfillment: 'affiliate' | 'dropship'
  kind: 'product' | 'treatment' | 'clinic'
  qty: number
  sku?: string
  priceCents?: number
  supplierStock?: number | null
  supplier?: string
  shipsFrom?: 'supplier'
  variant?: string
  shopifyVariantId?: string
}

function retailerFromCta(ctaLabel: string): string | null {
  return ctaLabel.startsWith('Shop at ') ? ctaLabel.slice('Shop at '.length) : null
}

export function parsePrice(label: string): number | null {
  const match = /^\$(\d+)(?:\.(\d{2}))?$/.exec(label.trim())
  if (!match) return null
  return Number(match[1]) + Number(match[2] ?? '0') / 100
}

export function formatMoney(value: number): string {
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}

function dropshipFields(sale: DropshipSale) {
  return {
    fulfillment: 'dropship' as const,
    group: DROPSHIP_GROUP,
    sku: sale.sku,
    priceCents: sale.priceCents,
    supplierStock: sale.supplierStock,
    supplier: sale.supplier,
    shipsFrom: sale.shipsFrom,
    variant: sale.variant,
    shopifyVariantId: sale.shopifyVariantId,
    price: sale.priceCents / 100,
    priceLabel: formatMoney(sale.priceCents / 100),
  }
}

export function bagItem(id: string, qty = 1): BagItem | null {
  const product = catalog.find((item) => item.id === id && item.kind === 'product')
  if (product) {
    if (product.fulfillment === 'dropship' && !isDropshipSale(product)) return null
    const dropship = isDropshipSale(product) ? dropshipFields(product) : null
    return {
      id: product.id,
      brand: product.brand,
      group: dropship?.group ?? retailerFromCta(product.ctaLabel) ?? product.brand,
      name: product.name,
      priceLabel: dropship?.priceLabel ?? product.priceLabel,
      price: dropship?.price ?? parsePrice(product.priceLabel),
      image: product.image,
      imageAlt: product.imageAlt || `${product.brand} ${product.name}`,
      href: productUrl(product),
      ctaLabel: product.ctaLabel,
      fulfillment: dropship ? 'dropship' : 'affiliate',
      kind: 'product',
      qty: clampQty(qty, dropship?.supplierStock),
      sku: dropship?.sku,
      priceCents: dropship?.priceCents,
      supplierStock: dropship?.supplierStock,
      supplier: dropship?.supplier,
      shipsFrom: dropship?.shipsFrom,
      variant: dropship?.variant,
      shopifyVariantId: dropship?.shopifyVariantId,
    }
  }
  const garment = recoveryGarments.find((item) => item.id === id)
  if (!garment) return consultBagItem(id, qty)
  if (garment.fulfillment === 'dropship' && !isDropshipSale(garment)) return null
  const dropship = isDropshipSale(garment) ? dropshipFields(garment) : null
  return {
    id: garment.id,
    brand: garment.brand,
    group: dropship?.group ?? 'ShapewearUSA',
    name: garment.name,
    priceLabel: dropship?.priceLabel ?? garment.priceLabel,
    price: dropship?.price ?? parsePrice(garment.priceLabel),
    image: garment.image,
    imageAlt: garment.imageAlt,
    href: productUrl(garment),
    ctaLabel: 'Shop Now',
    fulfillment: dropship ? 'dropship' : 'affiliate',
    kind: 'product',
    qty: clampQty(qty, dropship?.supplierStock),
    sku: dropship?.sku,
    priceCents: dropship?.priceCents,
    supplierStock: dropship?.supplierStock,
    supplier: dropship?.supplier,
    shipsFrom: dropship?.shipsFrom,
    variant: dropship?.variant,
    shopifyVariantId: dropship?.shopifyVariantId,
  }
}

function consultBagItem(id: string, qty: number): BagItem | null {
  const catalogTreatment = catalog.find((item) => item.id === id && item.kind === 'treatment')
  if (catalogTreatment) {
    const href = consultHref(undefined, catalogTreatment.officialUrl)
    if (!href) return null
    return {
      id: catalogTreatment.id,
      brand: catalogTreatment.brand,
      group: catalogTreatment.brand,
      name: catalogTreatment.name,
      priceLabel: catalogTreatment.priceLabel,
      price: null,
      image: catalogTreatment.image,
      imageAlt: catalogTreatment.imageAlt || `${catalogTreatment.brand} ${catalogTreatment.name}`,
      href,
      ctaLabel: 'Book a consult',
      fulfillment: 'affiliate',
      kind: 'treatment',
      qty: clampQty(qty),
    }
  }

  const treatment = treatments.find((item) => item.id === id)
  if (treatment) {
    const href = consultHref(undefined, treatment.officialUrl)
    if (!href) return null
    return {
      id: treatment.id,
      brand: 'Treatment',
      group: 'Treatments',
      name: treatment.name,
      priceLabel: 'Clinic pricing',
      price: null,
      imageAlt: treatment.name,
      href,
      ctaLabel: 'Book a consult',
      fulfillment: 'affiliate',
      kind: 'treatment',
      qty: clampQty(qty),
    }
  }

  const center = treatmentCenters.find((item) => item.id === id)
  if (center) {
    const href = consultHref(center.bookingUrl, center.website)
    if (!href) return null
    return {
      id: center.id,
      brand: center.name,
      group: center.name,
      name: center.name,
      priceLabel: 'Clinic pricing',
      price: null,
      imageAlt: center.name,
      href,
      ctaLabel: 'Book a consult',
      fulfillment: 'affiliate',
      kind: 'clinic',
      qty: clampQty(qty),
    }
  }

  const doctor = directoryProviders.find((item) => item.id === id)
  if (!doctor) return null
  const centerSites = doctor.centerIds.flatMap((centerId) => {
    const center = treatmentCenters.find((entry) => entry.id === centerId)
    return center ? [center.bookingUrl, center.website] : []
  })
  const href = firstConsultHref(doctor.bookingUrl, ...centerSites, doctor.profileUrl)
  if (!href) return null
  return {
    id: doctor.id,
    brand: doctor.name,
    group: doctor.name,
    name: doctor.name,
    priceLabel: 'Clinic pricing',
    price: null,
    imageAlt: doctor.name,
    href,
    ctaLabel: 'Book a consult',
    fulfillment: 'affiliate',
    kind: 'clinic',
    qty: clampQty(qty),
  }
}

function clampQty(qty: number, supplierStock?: number | null): number {
  const whole = Number.isInteger(qty) ? qty : 1
  const capped = Math.min(MAX_QTY, Math.max(1, whole))
  if (typeof supplierStock === 'number' && supplierStock > 0) return Math.min(capped, supplierStock)
  return capped
}

function readLine(value: unknown): BagLine | null {
  if (typeof value === 'string') {
    const [id, rawQty] = value.split(':')
    if (!ID_PATTERN.test(id) || !bagItem(id)) return null
    const qty = rawQty === undefined ? 1 : Number(rawQty)
    return { id, qty: bagItem(id, qty)?.qty ?? 1 }
  }
  if (!value || typeof value !== 'object') return null
  const line = value as { id?: unknown; qty?: unknown }
  if (typeof line.id !== 'string' || !ID_PATTERN.test(line.id) || !bagItem(line.id)) return null
  const qty = typeof line.qty === 'number' ? line.qty : 1
  return { id: line.id, qty: bagItem(line.id, qty)?.qty ?? 1 }
}

export function sanitizeBagLines(lines: unknown): BagLine[] {
  if (!Array.isArray(lines)) return []
  const seen = new Set<string>()
  const clean: BagLine[] = []
  for (const value of lines) {
    const line = readLine(value)
    if (!line || seen.has(line.id)) continue
    const item = bagItem(line.id, line.qty)
    if (!item) continue
    seen.add(line.id)
    clean.push({ id: line.id, qty: item.fulfillment === 'dropship' ? item.qty : 1 })
    if (clean.length >= MAX_IDS) break
  }
  return clean
}

export function sanitizeBagIds(ids: unknown): string[] {
  return sanitizeBagLines(ids).map((line) => line.id)
}

export function readBagLines(): BagLine[] {
  try {
    const raw = localStorage.getItem(BAG_KEY)
    if (!raw) return []
    return sanitizeBagLines(JSON.parse(raw))
  } catch {
    return []
  }
}

export function readBagIds(): string[] {
  return readBagLines().map((line) => line.id)
}

export function writeBagLines(lines: BagLine[]) {
  const clean = sanitizeBagLines(lines)
  try {
    if (clean.length === 0) localStorage.removeItem(BAG_KEY)
    else localStorage.setItem(BAG_KEY, JSON.stringify(clean))
  } catch {
    // Blocked storage should not stop the bag for this visit.
  }
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(BAG_EVENT))
  return clean
}

export function writeBagIds(ids: string[]) {
  return writeBagLines(ids.map((id) => ({ id, qty: 1 }))).map((line) => line.id)
}

export function clearBagIds() {
  try {
    localStorage.removeItem(BAG_KEY)
  } catch {
    // Ignore blocked storage.
  }
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(BAG_EVENT))
}

export function readBagParam(search: string): BagLine[] | null {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search)
  if (!params.has('b')) return null
  const raw = params.get('b') ?? ''
  if (raw.length > 4000) return []
  return sanitizeBagLines(raw.split(',').map((part) => part.trim()).filter(Boolean))
}

export function bagPath(lines: Array<string | BagLine>): string {
  const clean = sanitizeBagLines(lines)
  if (!clean.length) return '/bag/'
  const encoded = clean.map((line) => (line.qty > 1 ? `${line.id}:${line.qty}` : line.id))
  return `/bag/?b=${encoded.join(',')}`
}

export function bagItems(lines: Array<string | BagLine>): BagItem[] {
  return sanitizeBagLines(lines)
    .map((line) => bagItem(line.id, line.qty))
    .filter((item): item is BagItem => Boolean(item))
}

export function lineTotal(item: BagItem): number | null {
  if (item.price === null) return null
  return item.price * item.qty
}

export function groupBagItems(items: BagItem[]): { group: string; items: BagItem[]; subtotal: number | null }[] {
  const groups: { group: string; items: BagItem[]; subtotal: number | null }[] = []
  for (const item of items) {
    if (item.fulfillment === 'dropship' || item.kind !== 'product') continue
    const existing = groups.find((entry) => entry.group === item.group)
    if (existing) existing.items.push(item)
    else groups.push({ group: item.group, items: [item], subtotal: 0 })
  }
  for (const entry of groups) {
    entry.subtotal = entry.items.every((item) => lineTotal(item) !== null)
      ? entry.items.reduce((sum, item) => sum + (lineTotal(item) ?? 0), 0)
      : null
  }
  return groups
}

export function dropshipBagItems(items: BagItem[]): BagItem[] {
  return items.filter((item) => item.fulfillment === 'dropship')
}

export function consultBagItems(items: BagItem[]): BagItem[] {
  return items.filter((item) => item.kind === 'treatment' || item.kind === 'clinic')
}

export function productBagItems(items: BagItem[]): BagItem[] {
  return items.filter((item) => item.kind === 'product')
}

export function dropshipSubtotal(items: BagItem[]): number | null {
  const dropship = dropshipBagItems(items)
  if (dropship.length === 0) return 0
  if (dropship.some((item) => lineTotal(item) === null)) return null
  return dropship.reduce((sum, item) => sum + (lineTotal(item) ?? 0), 0)
}
