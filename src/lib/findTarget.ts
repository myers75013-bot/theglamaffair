import {
  categoryLabel,
  familyLabel,
  productUrl,
  type CatalogItem,
  type TreatmentFamily,
} from '../data/affiliates'
import { brandFromOfficialUrl, brandLocator, type BrandLocator } from '../data/locators'
import { treatmentUrl, type TreatmentSpotlight } from '../data/treatments'

export interface FindTarget {
  id: string
  name: string
  brand: string
  categoryLabel: string
  priceLabel: string
  officialUrl: string
  ctaLabel: string
  kind: 'product' | 'treatment'
  family?: TreatmentFamily
  mapsQuery: string
  locator?: BrandLocator
}

export const nearbySearchTarget: FindTarget = {
  id: 'find-nearby',
  name: 'Clinics and studios near you',
  brand: 'The Glam Affair Luxury',
  categoryLabel: 'Find Nearby',
  priceLabel: 'Nearby search',
  officialUrl: 'https://theglamaffair.com/treatment-centers/',
  ctaLabel: 'View treatment centers',
  kind: 'treatment',
  mapsQuery: 'med spa',
}

export function targetFromCatalog(item: CatalogItem): FindTarget {
  return {
    id: item.id,
    name: item.name,
    brand: item.brand,
    categoryLabel: item.family ? familyLabel(item.family) : categoryLabel(item.category),
    priceLabel: item.priceLabel,
    officialUrl: productUrl(item),
    ctaLabel: item.ctaLabel,
    kind: item.kind,
    family: item.family,
    mapsQuery: mapsQueryFor(item.kind, item.brand, item.name, item.family),
    locator: brandLocator(item.brand),
  }
}

export function targetFromTreatment(treatment: TreatmentSpotlight): FindTarget {
  const brand = brandFromOfficialUrl(treatment.officialUrl)
  return {
    id: `treatment-${treatment.id}`,
    name: treatment.name,
    brand,
    categoryLabel: familyLabel(treatment.family),
    priceLabel: 'Clinic pricing',
    officialUrl: treatmentUrl(treatment),
    ctaLabel: treatment.ctaLabel,
    kind: 'treatment',
    family: treatment.family,
    mapsQuery: mapsQueryFor('treatment', brand, treatment.name, treatment.family),
    locator: brandLocator(brand),
  }
}

function mapsQueryFor(
  kind: 'product' | 'treatment',
  brand: string,
  name: string,
  family?: TreatmentFamily,
): string {
  if (kind === 'product') return `${brand} ${name}`
  if (family === 'injectables') return `${name} med spa`
  if (family === 'lasers') return `${name} laser clinic`
  if (family === 'prp') return `${name} dermatology`
  return `${name} med spa`
}
