export interface DirectoryRegion {
  countryCode: string
  country: string
  regions: string[]
}

export const directoryRegions: DirectoryRegion[] = [
  {
    "countryCode": "US",
    "country": "United States",
    "regions": [
      "California",
      "New York",
      "Florida",
      "Texas"
    ]
  },
  {
    "countryCode": "GB",
    "country": "United Kingdom",
    "regions": [
      "England"
    ]
  },
  {
    "countryCode": "FR",
    "country": "France",
    "regions": [
      "Île-de-France"
    ]
  },
  {
    "countryCode": "CH",
    "country": "Switzerland",
    "regions": [
      "Zurich",
      "Geneva"
    ]
  },
  {
    "countryCode": "IT",
    "country": "Italy",
    "regions": [
      "Lombardy"
    ]
  },
  {
    "countryCode": "AE",
    "country": "United Arab Emirates",
    "regions": [
      "Dubai"
    ]
  },
  {
    "countryCode": "KR",
    "country": "South Korea",
    "regions": [
      "Seoul"
    ]
  },
  {
    "countryCode": "JP",
    "country": "Japan",
    "regions": [
      "Tokyo"
    ]
  }
]

export const COUNTRY_NAMES: Record<string, string> = {
  "US": "United States",
  "GB": "United Kingdom",
  "FR": "France",
  "CH": "Switzerland",
  "IT": "Italy",
  "AE": "United Arab Emirates",
  "KR": "South Korea",
  "JP": "Japan"
}

export function countryName(countryCode: string): string {
  return COUNTRY_NAMES[countryCode] ?? countryCode
}

export function usesMiles(countryCode?: string): boolean {
  return countryCode === 'US' || countryCode === 'GB'
}
