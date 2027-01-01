import type { ListingTier } from '../lib/consult'

export interface TreatmentCenter {
  id: string
  name: string
  type: string
  countryCode: string
  region: string
  city: string
  postalCode: string
  address: string
  lat: number
  lon: number
  website: string
  /** Clinic booking page, when one is known. Leave unset to use the official website. */
  bookingUrl?: string
  /** listed is editorial. featured and spotlight are paid and must show the paid-listing label. */
  tier?: ListingTier
  phone?: string
  treatmentIds: string[]
  notes?: string
}

export const treatmentCenters: TreatmentCenter[] = [
  {
    "id": "disc-beverly-hills",
    "name": "Dermatology Institute of Southern California — Beverly Hills",
    "type": "Dermatology clinic",
    "countryCode": "US",
    "region": "California",
    "city": "Beverly Hills",
    "postalCode": "90211",
    "address": "9090 Burton Way, Beverly Hills, CA 90211, United States",
    "lat": 34.071942,
    "lon": -118.389472,
    "website": "https://dermsurgery.net/",
    "phone": "+1 310-392-1111",
    "treatmentIds": [
      "ultherapy",
      "morpheus8",
      "sculptra",
      "radiesse",
      "peels",
      "hydra",
      "rf",
      "hair-removal",
      "prp-hair",
      "botox",
      "juvederm",
      "lip-fillers"
    ],
    "notes": "Treatments are listed for the practice as a whole; confirm availability at the Beverly Hills office."
  },
  {
    "id": "nyderm-new-york",
    "name": "NY Derm — Dermatology & Laser Surgery Center of New York",
    "type": "Dermatology and laser surgery center",
    "countryCode": "US",
    "region": "New York",
    "city": "New York",
    "postalCode": "10028",
    "address": "955 Park Avenue, New York, NY 10028, United States",
    "lat": 40.77722,
    "lon": -73.958905,
    "website": "https://www.nyderm.org/",
    "phone": "+1 212-570-2067",
    "treatmentIds": [
      "peels",
      "rf",
      "laser",
      "ipl",
      "hair-removal",
      "tattoo-removal",
      "botox",
      "xeomin",
      "juvederm"
    ]
  },
  {
    "id": "miami-dermatology-laser-institute",
    "name": "Miami Dermatology and Laser Institute",
    "type": "Dermatology and laser institute",
    "countryCode": "US",
    "region": "Florida",
    "city": "Miami",
    "postalCode": "33133",
    "address": "3683 South Miami Avenue, Suite 200, Miami, FL 33133, United States",
    "lat": 25.739983,
    "lon": -80.215871,
    "website": "https://www.miamidermlaser.com/",
    "phone": "+1 305-279-6060",
    "treatmentIds": [
      "laser",
      "ipl",
      "hair-removal",
      "tattoo-removal",
      "botox",
      "lip-fillers"
    ],
    "notes": "Address taken from the current contact page and Florida Department of Health profile; the suite number appears on the Florida profile. Older structured data on the clinic homepage lists a different address."
  },
  {
    "id": "dallas-center-dermatology-aesthetics",
    "name": "Dallas Center for Dermatology and Aesthetics",
    "type": "Dermatology and aesthetics clinic",
    "countryCode": "US",
    "region": "Texas",
    "city": "Dallas",
    "postalCode": "75225",
    "address": "8201 Preston Road #350, Dallas, TX 75225, United States",
    "lat": 32.862664,
    "lon": -96.804899,
    "website": "https://www.dallascosmeticderm.com/",
    "phone": "+1 214-631-7546",
    "treatmentIds": [
      "sculptra",
      "radiesse",
      "peels",
      "hydra",
      "laser",
      "ipl",
      "hair-removal",
      "tattoo-removal",
      "botox",
      "juvederm"
    ]
  },
  {
    "id": "self-london-harley-street",
    "name": "Self London",
    "type": "Dermatology and laser clinic",
    "countryCode": "GB",
    "region": "England",
    "city": "London",
    "postalCode": "W1G 9PQ",
    "address": "14 Harley Street, London W1G 9PQ, United Kingdom",
    "lat": 51.517531,
    "lon": -0.146078,
    "website": "https://selflondon.com/",
    "phone": "+44 20 3282 0015",
    "treatmentIds": [
      "sofwave",
      "bbl-heroic",
      "profhilo",
      "peels",
      "laser",
      "ipl"
    ]
  },
  {
    "id": "dr-david-jack-harley-street",
    "name": "Dr David Jack Skin & Aesthetic Clinic — Harley Street",
    "type": "Skin and aesthetic clinic",
    "countryCode": "GB",
    "region": "England",
    "city": "London",
    "postalCode": "W1G 7HQ",
    "address": "74 Harley Street, London W1G 7HQ, United Kingdom",
    "lat": 51.519947,
    "lon": -0.147064,
    "website": "https://drdavidjack.com/pages/harley-street-clinic",
    "phone": "+44 20 7589 6309",
    "treatmentIds": [
      "morpheus8",
      "profhilo",
      "rf",
      "ipl",
      "lip-fillers",
      "prp-hair"
    ],
    "notes": "Profhilo and PRP for hair loss are listed among the treatments performed by Dr. David Jack; the other listed treatments appear on the Harley Street clinic page."
  },
  {
    "id": "maison-tremoille-paris",
    "name": "Maison Trémoille",
    "type": "Aesthetic medicine, dermatology, and surgery center",
    "countryCode": "FR",
    "region": "Île-de-France",
    "city": "Paris",
    "postalCode": "75008",
    "address": "20 rue de la Trémoille, 75008 Paris, France",
    "lat": 48.867161,
    "lon": 2.303351,
    "website": "https://esthetique-tremoille.com/en/",
    "phone": "+33 1 40 06 07 96",
    "treatmentIds": [
      "morpheus8",
      "profhilo",
      "peels",
      "hydra",
      "rf",
      "laser",
      "hair-removal",
      "tattoo-removal",
      "prp-hair",
      "botox"
    ]
  },
  {
    "id": "swiss-derma-clinic-zurich",
    "name": "Swiss Derma Clinic",
    "type": "Dermatology and aesthetic clinic",
    "countryCode": "CH",
    "region": "Zurich",
    "city": "Zurich",
    "postalCode": "8001",
    "address": "Löwenstrasse 1, 8001 Zürich, Switzerland",
    "lat": 47.373043,
    "lon": 8.534403,
    "website": "https://swissdermaclinic.ch/en/",
    "phone": "+41 44 739 9000",
    "treatmentIds": [
      "sofwave",
      "radiesse",
      "profhilo",
      "peels",
      "hair-removal",
      "tattoo-removal"
    ]
  },
  {
    "id": "clinique-croix-dor-geneva",
    "name": "Clinique de la Croix d'Or",
    "type": "Aesthetic and cosmetic surgery clinic",
    "countryCode": "CH",
    "region": "Geneva",
    "city": "Geneva",
    "postalCode": "1204",
    "address": "Rue de la Croix-d'Or 7, 4th floor, 1204 Genève, Switzerland",
    "lat": 46.2029,
    "lon": 6.148342,
    "website": "https://www.cliniquedelacroixdor.ch/en/",
    "phone": "+41 22 736 50 50",
    "treatmentIds": [
      "sculptra",
      "radiesse",
      "profhilo",
      "peels",
      "hydra",
      "hair-removal"
    ]
  },
  {
    "id": "studio-ghislanzoni-milan",
    "name": "Studio Ghislanzoni",
    "type": "Dermatology clinic",
    "countryCode": "IT",
    "region": "Lombardy",
    "city": "Milan",
    "postalCode": "20136",
    "address": "Viale Gian Galeazzo 29, 20136 Milano, Italy",
    "lat": 45.452669,
    "lon": 9.185162,
    "website": "https://www.studioghislanzoni.com/",
    "phone": "+39 02 8457 9487",
    "treatmentIds": [
      "peels",
      "laser",
      "hair-removal",
      "tattoo-removal"
    ]
  },
  {
    "id": "hortman-clinics-dubai",
    "name": "Hortman Clinics — Jumeirah 3",
    "type": "Aesthetic and dermatology clinic",
    "countryCode": "AE",
    "region": "Dubai",
    "city": "Dubai",
    "postalCode": "",
    "address": "450 Jumeirah St, Jumeirah 3, Dubai, United Arab Emirates",
    "lat": 25.191296,
    "lon": 55.232009,
    "website": "https://hortmanclinics.com/",
    "phone": "+971 4 394 6424",
    "treatmentIds": [
      "ultherapy",
      "sofwave",
      "morpheus8",
      "profhilo",
      "picoway",
      "bbl-heroic",
      "moxi",
      "peels",
      "rf",
      "hair-removal",
      "prp-microneedling",
      "lip-fillers",
      "botox"
    ],
    "notes": "No postal code is published by the clinic."
  },
  {
    "id": "cosmesurge-jumeirah-dubai",
    "name": "CosmeSurge Plastic Surgery Hospital — Jumeirah",
    "type": "Plastic surgery and aesthetic hospital",
    "countryCode": "AE",
    "region": "Dubai",
    "city": "Dubai",
    "postalCode": "",
    "address": "02 Jumeirah Beach Road, opposite Burj Al Arab, Umm Suqeim 2, Dubai, United Arab Emirates",
    "lat": 25.14998,
    "lon": 55.199072,
    "website": "https://www.cosmesurge.com/",
    "phone": "800 26763",
    "treatmentIds": [
      "hydra",
      "hair-removal",
      "tattoo-removal",
      "peels",
      "laser",
      "botox",
      "lip-fillers"
    ],
    "notes": "No postal code is published by the clinic. The phone number is a UAE toll-free number. Treatments listed are those named for Dr. Serena Saade, who practices at this hospital."
  },
  {
    "id": "the-heal-seoul",
    "name": "The Heal Dermatology — Sinsa",
    "type": "Dermatology clinic",
    "countryCode": "KR",
    "region": "Seoul",
    "city": "Seoul",
    "postalCode": "06027",
    "address": "652 Gangnam-daero, Sinsa Square 1F, 3F, & 7F, Sinsa-dong, Gangnam-gu, Seoul 06027, South Korea",
    "lat": 37.519903,
    "lon": 127.019069,
    "website": "https://www.seoulskinspecialists.com/",
    "treatmentIds": [
      "ultherapy",
      "sculptra",
      "radiesse",
      "rejuran",
      "picoway",
      "peels",
      "rf",
      "hair-removal",
      "tattoo-removal",
      "botox",
      "xeomin",
      "juvederm"
    ],
    "notes": "Postal code and coordinates are from OpenStreetMap for the street address published by the clinic. The clinic’s own structured data gives slightly different coordinates."
  },
  {
    "id": "delight-dermatology-seoul",
    "name": "Delight Dermatology Clinic",
    "type": "Dermatology clinic",
    "countryCode": "KR",
    "region": "Seoul",
    "city": "Seoul",
    "postalCode": "06536",
    "address": "4F, Building B, 509 Gangnam-daero, Seocho-gu, Seoul 06536, South Korea",
    "lat": 37.507645,
    "lon": 127.017669,
    "website": "https://www.seouldermatologyclinic.com/",
    "phone": "+82 2-517-9991",
    "treatmentIds": [
      "ultherapy",
      "sofwave",
      "sculptra",
      "rejuran",
      "peels",
      "rf",
      "laser",
      "ipl",
      "hair-removal",
      "tattoo-removal",
      "botox",
      "lip-fillers",
      "cheek-filler"
    ],
    "notes": "Located in the Gangnam area, in Seocho-gu."
  },
  {
    "id": "bianca-clinic-ginza",
    "name": "BIANCA CLINIC — Ginza",
    "type": "Aesthetic and plastic surgery clinic",
    "countryCode": "JP",
    "region": "Tokyo",
    "city": "Tokyo",
    "postalCode": "104-0061",
    "address": "12F ONE GINZA, 1-8-19 Ginza, Chuo-ku, Tokyo 104-0061, Japan",
    "lat": 35.674311,
    "lon": 139.768645,
    "website": "https://biancaclinic.jp/",
    "phone": "+81 50-3196-4834",
    "treatmentIds": [
      "morpheus8",
      "sculptra",
      "radiesse",
      "profhilo",
      "rejuran",
      "peels",
      "hydra",
      "rf",
      "hair-removal",
      "tattoo-removal",
      "botox",
      "juvederm"
    ],
    "notes": "Treatments are listed on BIANCA’s English-language site for its Tokyo clinics; confirm availability at Ginza."
  },
  {
    "id": "rejuva-omotesando-tokyo",
    "name": "Rejuva Medical Clinic — Omotesando",
    "type": "Aesthetic medical clinic",
    "countryCode": "JP",
    "region": "Tokyo",
    "city": "Tokyo",
    "postalCode": "107-0062",
    "address": "3rd Floor, 3-7-19 Minami-Aoyama, Minato-ku, Tokyo 107-0062, Japan",
    "lat": 35.666026,
    "lon": 139.715907,
    "website": "https://rejuva.jp/en",
    "phone": "+81 3-6434-7323",
    "treatmentIds": [
      "morpheus8",
      "rf",
      "botox"
    ]
  }
]
