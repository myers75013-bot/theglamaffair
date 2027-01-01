import type { ListingTier } from '../lib/consult'

export interface DirectoryProvider {
  id: string
  name: string
  credentials: string
  specialty: string
  centerIds: string[]
  countryCode: string
  region: string
  city: string
  lat: number
  lon: number
  profileUrl: string
  /** Clinic booking page, when one is known. Leave unset to use the clinic or profile website. */
  bookingUrl?: string
  /** listed is editorial. featured and spotlight are paid and must show the paid-listing label. */
  tier?: ListingTier
  treatmentIds: string[]
  credentialNote: string
  treatmentScope: string
  treatmentNote: string
}

export const directoryProviders: DirectoryProvider[] = [
  {
    "id": "daniel-behroozan",
    "name": "Dr. Daniel Behroozan",
    "credentials": "MD, FAAD, FACMS",
    "specialty": "Dermatology and dermatologic surgery",
    "centerIds": [
      "disc-beverly-hills"
    ],
    "countryCode": "US",
    "region": "California",
    "city": "Beverly Hills",
    "lat": 34.071942,
    "lon": -118.389472,
    "profileUrl": "https://dermsurgery.net/drbehroozan/",
    "treatmentIds": [],
    "credentialNote": "Diplomate of the American Board of Dermatology (United States); Fellow of the American Academy of Dermatology, per his official practice biography.",
    "treatmentScope": "not-specified",
    "treatmentNote": "The official biography does not specify individual treatments matching this directory. See the affiliated center for its listed treatments."
  },
  {
    "id": "macrene-alexiades",
    "name": "Dr. Macrene Alexiades",
    "credentials": "MD, PhD",
    "specialty": "Dermatology and laser surgery",
    "centerIds": [
      "nyderm-new-york"
    ],
    "countryCode": "US",
    "region": "New York",
    "city": "New York",
    "lat": 40.77722,
    "lon": -73.958905,
    "profileUrl": "https://www.nyderm.org/biography",
    "treatmentIds": [
      "laser"
    ],
    "credentialNote": "Board-certified dermatologist and Diplomate of the American Board of Dermatology (United States); her biography also states that she is a Diplomate of the European Board of Dermatology.",
    "treatmentScope": "provider",
    "treatmentNote": ""
  },
  {
    "id": "jill-waibel",
    "name": "Dr. Jill S. Waibel",
    "credentials": "MD",
    "specialty": "Dermatology and cutaneous laser surgery",
    "centerIds": [
      "miami-dermatology-laser-institute"
    ],
    "countryCode": "US",
    "region": "Florida",
    "city": "Miami",
    "lat": 25.739983,
    "lon": -80.215871,
    "profileUrl": "https://www.miamidermlaser.com/jill-waibel",
    "treatmentIds": [],
    "credentialNote": "Certified in Dermatology by the American Board of Dermatology (United States), certified October 1, 2005; active Florida medical license ME99968, per the Florida Department of Health.",
    "treatmentScope": "not-specified",
    "treatmentNote": "The official biography does not specify individual treatments matching this directory. See the affiliated center for its listed treatments."
  },
  {
    "id": "kristel-polder",
    "name": "Dr. Kristel Polder",
    "credentials": "MD, FAAD",
    "specialty": "Medical and cosmetic dermatology",
    "centerIds": [
      "dallas-center-dermatology-aesthetics"
    ],
    "countryCode": "US",
    "region": "Texas",
    "city": "Dallas",
    "lat": 32.862664,
    "lon": -96.804899,
    "profileUrl": "https://www.dallascosmeticderm.com/about-us/dr-polder/",
    "treatmentIds": [],
    "credentialNote": "Diplomate of the American Board of Dermatology (United States); Fellow of the American Academy of Dermatology; licensed physician in Texas, per her official practice biography.",
    "treatmentScope": "not-specified",
    "treatmentNote": "The official biography does not specify individual treatments matching this directory. See the affiliated center for its listed treatments."
  },
  {
    "id": "anjali-mahto",
    "name": "Dr. Anjali Mahto",
    "credentials": "MBBCh, BSc, FRCP",
    "specialty": "Consultant dermatologist",
    "centerIds": [
      "self-london-harley-street"
    ],
    "countryCode": "GB",
    "region": "England",
    "city": "London",
    "lat": 51.517531,
    "lon": -0.146078,
    "profileUrl": "https://selflondon.com/about/team/",
    "treatmentIds": [
      "laser"
    ],
    "credentialNote": "Consultant Dermatologist and Fellow of the Royal College of Physicians (United Kingdom), with MBBCh and BSc qualifications, per Self London’s official team page.",
    "treatmentScope": "provider",
    "treatmentNote": ""
  },
  {
    "id": "david-jack",
    "name": "Dr. David Jack",
    "credentials": "Member, Royal College of Surgeons of Edinburgh",
    "specialty": "Aesthetic medicine",
    "centerIds": [
      "dr-david-jack-harley-street"
    ],
    "countryCode": "GB",
    "region": "England",
    "city": "London",
    "lat": 51.519947,
    "lon": -0.147064,
    "profileUrl": "https://drdavidjack.com/pages/practitioner-dr-david-jack",
    "treatmentIds": [
      "morpheus8",
      "profhilo",
      "rf",
      "prp-hair"
    ],
    "credentialNote": "Aesthetic doctor and member of the Royal College of Surgeons of Edinburgh (United Kingdom), with prior NHS training in plastic surgery and other specialties, per his official biography. He is not presented here as a consultant dermatologist or consultant plastic surgeon.",
    "treatmentScope": "provider",
    "treatmentNote": ""
  },
  {
    "id": "nicolas-brault",
    "name": "Dr. Nicolas Brault",
    "credentials": "RPPS 10101720224",
    "specialty": "Plastic, reconstructive, and aesthetic surgery",
    "centerIds": [
      "maison-tremoille-paris"
    ],
    "countryCode": "FR",
    "region": "Île-de-France",
    "city": "Paris",
    "lat": 48.867161,
    "lon": 2.303351,
    "profileUrl": "https://esthetique-tremoille.com/en/centre/equipe/dr-brault/",
    "treatmentIds": [
      "botox"
    ],
    "credentialNote": "Plastic surgeon registered with the French Medical Council (Ordre des Médecins, France) under RPPS 10101720224, per his official clinic biography.",
    "treatmentScope": "provider",
    "treatmentNote": ""
  },
  {
    "id": "evangelia-georgouli",
    "name": "Dr. Evangelia (Lia) Georgouli",
    "credentials": "MD, FMH",
    "specialty": "Dermatology and venereology",
    "centerIds": [
      "swiss-derma-clinic-zurich"
    ],
    "countryCode": "CH",
    "region": "Zurich",
    "city": "Zurich",
    "lat": 47.373043,
    "lon": 8.534403,
    "profileUrl": "https://swissdermaclinic.ch/en/evangelia-lia-georgouli-specialist-fmh-dermatology-venereology/",
    "treatmentIds": [],
    "credentialNote": "Specialist in Dermatology and Venereology, FMH (Swiss Medical Association, Switzerland), per Swiss Derma Clinic’s official website.",
    "treatmentScope": "not-specified",
    "treatmentNote": "The official biography does not specify individual treatments matching this directory. See the affiliated center for its listed treatments."
  },
  {
    "id": "bachir-athmani",
    "name": "Dr. Bachir Athmani",
    "credentials": "MD, FMH",
    "specialty": "Plastic and aesthetic surgery",
    "centerIds": [
      "clinique-croix-dor-geneva"
    ],
    "countryCode": "CH",
    "region": "Geneva",
    "city": "Geneva",
    "lat": 46.2029,
    "lon": 6.148342,
    "profileUrl": "https://www.cliniquedelacroixdor.ch/en/our-team/dr-athmani-bachir/",
    "treatmentIds": [],
    "credentialNote": "Plastic and aesthetic surgeon registered in the Canton of Geneva, with the Federation of Swiss Doctors (FMH, Switzerland), and with the Order of Physicians (France); holds a French specialized diploma in plastic, aesthetic, and reconstructive surgery, per his official clinic biography.",
    "treatmentScope": "not-specified",
    "treatmentNote": "The official biography does not specify individual treatments matching this directory. See the affiliated center for its listed treatments."
  },
  {
    "id": "massimo-ghislanzoni",
    "name": "Dr. Massimo Ghislanzoni",
    "credentials": "Specialist in Dermatology and Venereology",
    "specialty": "Dermatology and venereology",
    "centerIds": [
      "studio-ghislanzoni-milan"
    ],
    "countryCode": "IT",
    "region": "Lombardy",
    "city": "Milan",
    "lat": 45.452669,
    "lon": 9.185162,
    "profileUrl": "https://www.studioghislanzoni.com/dr-ghislanzoni/",
    "treatmentIds": [],
    "credentialNote": "Medical degree (1995) and specialization in Dermatology and Venereology (2001), Italy; medical director of Studio Ghislanzoni, per his official clinic biography.",
    "treatmentScope": "not-specified",
    "treatmentNote": "The official biography does not specify individual treatments matching this directory. See the affiliated center for its listed treatments."
  },
  {
    "id": "anna-zakhozha",
    "name": "Dr. Anna Zakhozha",
    "credentials": "Specialist Dermatology; DHA licensed",
    "specialty": "Medical and aesthetic dermatology",
    "centerIds": [
      "hortman-clinics-dubai"
    ],
    "countryCode": "AE",
    "region": "Dubai",
    "city": "Dubai",
    "lat": 25.191296,
    "lon": 55.232009,
    "profileUrl": "https://hortmanclinics.com/our-team-2/dr-anna-zakhozha/",
    "treatmentIds": [
      "ultherapy",
      "morpheus8",
      "picoway",
      "rf",
      "botox",
      "prp-microneedling"
    ],
    "credentialNote": "Specialist Dermatology licensed by the Dubai Health Authority (DHA, United Arab Emirates), license 00220062-006, as stated on Hortman Clinics’ official profile. The profile says “Board Certified: Yes” without naming a board, so no specific board is listed.",
    "treatmentScope": "provider",
    "treatmentNote": ""
  },
  {
    "id": "serena-saade",
    "name": "Dr. Serena Saade",
    "credentials": "MD; Specialist Dermatology; DHA licensed",
    "specialty": "Dermatology and aesthetic medicine",
    "centerIds": [
      "cosmesurge-jumeirah-dubai"
    ],
    "countryCode": "AE",
    "region": "Dubai",
    "city": "Dubai",
    "lat": 25.14998,
    "lon": 55.199072,
    "profileUrl": "https://www.cosmesurge.com/doctor/dr-serena-saade/",
    "treatmentIds": [
      "hydra",
      "hair-removal",
      "tattoo-removal",
      "peels",
      "laser",
      "botox",
      "lip-fillers"
    ],
    "credentialNote": "Specialist in Dermatology, licensed by the Dubai Health Authority (DHA, United Arab Emirates); Doctor of Medicine and dermatology residency at the American University of Beirut, Lebanon, per her official CosmeSurge profile.",
    "treatmentScope": "provider",
    "treatmentNote": ""
  },
  {
    "id": "park-ju-hyuk",
    "name": "Dr. Park Ju Hyuk",
    "credentials": "Korean board-certified dermatologist",
    "specialty": "Dermatology",
    "centerIds": [
      "the-heal-seoul"
    ],
    "countryCode": "KR",
    "region": "Seoul",
    "city": "Seoul",
    "lat": 37.519903,
    "lon": 127.019069,
    "profileUrl": "https://www.seoulskinspecialists.com/about",
    "treatmentIds": [
      "botox",
      "rejuran"
    ],
    "credentialNote": "Korean board-certified dermatologist (South Korea), per The Heal Dermatology’s official about page. The page does not name the certifying board.",
    "treatmentScope": "provider",
    "treatmentNote": ""
  },
  {
    "id": "kazuaki-hotta",
    "name": "Dr. Kazuaki Hotta",
    "credentials": "MD, JSAPS",
    "specialty": "Aesthetic plastic surgery",
    "centerIds": [
      "bianca-clinic-ginza"
    ],
    "countryCode": "JP",
    "region": "Tokyo",
    "city": "Tokyo",
    "lat": 35.674311,
    "lon": 139.768645,
    "profileUrl": "https://biancaclinic-tokyo.com/doctor/",
    "treatmentIds": [],
    "credentialNote": "Board-certified plastic surgeon, Japan Society of Aesthetic Plastic Surgery (JSAPS, Japan), per BIANCA’s official doctor pages.",
    "treatmentScope": "not-specified",
    "treatmentNote": "The official biography does not specify individual treatments matching this directory. See the affiliated center for its listed treatments."
  }
]
