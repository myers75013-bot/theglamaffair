export interface BrandLocator {
  label: string
  url: string
}

const locators: Record<string, BrandLocator> = {
  'Obagi Medical': {
    label: 'Find an Obagi physician',
    url: 'https://www.obagi.com/pages/physician-finder',
  },
  SkinCeuticals: {
    label: 'Find a SkinCeuticals professional',
    url: 'https://www.skinceuticals.com/find-skincare-professional.html',
  },
  'Alastin Skincare': {
    label: 'Find an Alastin provider',
    url: 'https://alastin.com/pages/provider-locator',
  },
  EltaMD: {
    label: 'Find an EltaMD physician',
    url: 'https://eltamd.com/pages/physician-locator',
  },
  'Revision Skincare': {
    label: 'Find a Revision professional',
    url: 'https://revisionskincare.com/pages/find-a-skincare-professional',
  },
  LaserAway: {
    label: 'Find a LaserAway clinic',
    url: 'https://www.laseraway.com/locations/',
  },
  'Advanced Dermatology': {
    label: 'Find an Advanced Dermatology clinic',
    url: 'https://www.advancedderm.com/locations',
  },
  OVME: {
    label: 'Find an OVME studio',
    url: 'https://ovme.com/pages/locations',
  },
}

export function brandLocator(brand: string): BrandLocator | undefined {
  return locators[brand]
}

export function brandFromOfficialUrl(url: string): string {
  if (url.includes('laseraway.com')) return 'LaserAway'
  if (url.includes('advancedderm.com')) return 'Advanced Dermatology'
  if (url.includes('ovme.com')) return 'OVME'
  if (url.includes('ultherapy.com')) return 'Merz Aesthetics'
  if (url.includes('sofwave.com')) return 'Sofwave'
  if (url.includes('inmodemd.com')) return 'InMode'
  if (url.includes('galderma.com')) return 'Galderma'
  if (url.includes('radiesse.com')) return 'Merz Aesthetics'
  if (url.includes('ibsaderma.com')) return 'IBSA Derma'
  if (url.includes('rejuran.co.kr')) return 'PharmaResearch'
  if (url.includes('candelamedical.com')) return 'Candela Medical'
  if (url.includes('sciton.com')) return 'Sciton'
  return 'Clinic treatment'
}
