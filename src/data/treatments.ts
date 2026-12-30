import type { TreatmentFamily } from './affiliates'

export interface TreatmentSpotlight {
  id: string
  family: TreatmentFamily
  name: string
  summary: string
  downtime: string
  productIds: string[]
  officialUrl: string
  affiliateUrl: string
  ctaLabel: string
}

/**
 * Aesthetic treatment spotlights.
 * Paste an approved affiliate or booking URL into affiliateUrl.
 * Leave it blank to use the official clinic page.
 */
export const treatments: TreatmentSpotlight[] = [
  {
    id: 'peels',
    family: 'facials',
    name: 'Chemical Peels',
    summary:
      'Controlled exfoliation for dullness, congestion, and uneven tone. Depth is chosen with a clinician. LaserAway does not list a standalone peel; their Hydrafacial includes a gentle peel step, and the link below opens their clinical guide to chemical peels.',
    downtime: 'Redness for a day to a week, depending on depth',
    productIds: ['alastin-ultra-calm-cleanser', 'alastin-nectar', 'skinceuticals-triple-lipid', 'eltamd-uv-physical', 'lemieux-o2-calming', 'lemieux-egf-dna', 'skinmedica-tns', 'epicutis-lipid-serum', 'epicutis-recovery-set'],
    officialUrl: 'https://www.laseraway.com/articles/skinpen/skinpen-vs-chemical-peels-which-is-better-for-texture-and-glow/',
    affiliateUrl: '',
    ctaLabel: 'Read the peel guide',
  },
  {
    id: 'hydra',
    family: 'facials',
    name: 'Hydradermabrasion',
    summary:
      'A Hydrafacial-style treatment that cleanses, loosens debris, and floods the skin with hydration. A polished option when downtime needs to stay short.',
    downtime: 'Usually little to none',
    productIds: ['lemieux-iso-cell', 'lemieux-tgf', 'alastin-moisturizer', 'eltamd-uv-clear', 'lemieux-o2-calming'],
    officialUrl: 'https://www.laseraway.com/services/hydrafacial/',
    affiliateUrl: '',
    ctaLabel: 'View Treatment',
  },
  {
    id: 'rf',
    family: 'facials',
    name: 'RF Microneedling',
    summary:
      'Microneedling paired with radiofrequency for texture, firmness, and the look of acne scars. The home routine afterward stays quiet and reparative.',
    downtime: 'Pinkness and tightness for several days',
    productIds: ['alastin-nectar', 'lemieux-iso-cell', 'alastin-moisturizer', 'eltamd-uv-physical', 'lemieux-o2-calming', 'lemieux-egf-dna', 'skinmedica-tns', 'epicutis-lipid-serum', 'epicutis-recovery-set'],
    officialUrl: 'https://www.laseraway.com/services/rf-microneedling/',
    affiliateUrl: '',
    ctaLabel: 'View Treatment',
  },
  {
    id: 'laser',
    family: 'lasers',
    name: 'Laser Resurfacing',
    summary:
      'Fractional and glow-focused laser facials for tone, pores, and early photoaging. Results depend on a disciplined sunscreen habit while skin renews.',
    downtime: 'Warmth and a sandpaper texture for a few days',
    productIds: ['skinceuticals-gentle-cleanser', 'alastin-nectar', 'skinceuticals-triple-lipid', 'eltamd-uv-physical', 'lemieux-o2-calming', 'lemieux-egf-dna', 'skinmedica-tns', 'epicutis-lipid-serum', 'epicutis-recovery-set'],
    officialUrl: 'https://www.laseraway.com/services/clear-brilliant/',
    affiliateUrl: '',
    ctaLabel: 'View Treatment',
  },
  {
    id: 'ipl',
    family: 'lasers',
    name: 'IPL Photofacial',
    summary:
      'Intense pulsed light for sun spots, redness, and uneven tone. A clinician confirms candidacy, because IPL is not right for every skin tone or tan.',
    downtime: 'Warmth and darkened spots for several days, then flaking as pigment lifts',
    productIds: ['alastin-ultra-calm-cleanser', 'lemieux-iso-cell', 'alastin-moisturizer', 'eltamd-uv-physical', 'lemieux-o2-calming'],
    officialUrl: 'https://www.laseraway.com/services/photo-facials/',
    affiliateUrl: '',
    ctaLabel: 'View Treatment',
  },
  {
    id: 'hair-removal',
    family: 'lasers',
    name: 'Laser Hair Removal',
    summary:
      'Laser hair reduction for the face and body, usually as a series. LaserAway notes that blonde, red, grey, and white hair are not treated, because the laser targets pigment.',
    downtime: 'Warmth or mild redness for a day or two',
    productIds: ['lemieux-iso-cell', 'alastin-moisturizer', 'eltamd-uv-physical'],
    officialUrl: 'https://www.laseraway.com/services/laser-hair-removal/',
    affiliateUrl: '',
    ctaLabel: 'View Treatment',
  },
  {
    id: 'tattoo-removal',
    family: 'lasers',
    name: 'Laser Tattoo Removal',
    summary:
      'A series of laser sessions that fade unwanted ink. The plan depends on the tattoo’s color, age, size, and placement, and healing follows the clinic’s written aftercare.',
    downtime: 'Redness, swelling, or blistering while the treated skin heals',
    productIds: ['alastin-nectar', 'lemieux-iso-cell', 'skinceuticals-triple-lipid', 'eltamd-uv-physical'],
    officialUrl: 'https://www.laseraway.com/services/laser-tattoo-removal/',
    affiliateUrl: '',
    ctaLabel: 'View Treatment',
  },
  {
    id: 'prp-microneedling',
    family: 'prp',
    name: 'PRP Microneedling',
    summary:
      'Microneedling paired with platelet-rich plasma for collagen support, texture, and fine lines. LaserAway does not publish a PRP service page, so this link opens Advanced Dermatology’s microneedling and plasma therapy page.',
    downtime: 'Pinkness, tightness, and pinpoint marks for several days',
    productIds: ['alastin-ultra-calm-cleanser', 'alastin-nectar', 'lemieux-iso-cell', 'eltamd-uv-physical', 'lemieux-o2-calming', 'lemieux-egf-dna', 'skinmedica-tns', 'epicutis-lipid-serum', 'epicutis-recovery-set'],
    officialUrl: 'https://www.advancedderm.com/services/cosmetic-dermatology/skin-rejuvenation/microneedling-plasma-therapy',
    affiliateUrl: '',
    ctaLabel: 'View Treatment',
  },
  {
    id: 'prp-under-eye',
    family: 'prp',
    name: 'PRP Under-Eye Rejuvenation',
    summary:
      'Platelet-rich plasma for dark circles, crepey under-eye skin, and fine lines. OVME describes it as a skin-quality treatment that does not add filler volume, so hollowing that needs volume is a separate conversation with a clinician. Bruising is common.',
    downtime: 'Swelling or bruising for several days',
    productIds: ['lemieux-iso-cell', 'alastin-nectar', 'eltamd-uv-physical'],
    officialUrl: 'https://ovme.com/pages/under-eye-prp-learn-more',
    affiliateUrl: '',
    ctaLabel: 'View Treatment',
  },
  {
    id: 'prp-hair',
    family: 'prp',
    name: 'PRP Hair Restoration',
    summary:
      'Scalp injections of platelet-rich plasma for thinning hair, usually as a series. It sits beside facial aesthetics because the same clinics often offer both. Follow the clinic’s scalp aftercare before using any facial product on the treated area.',
    downtime: 'Scalp tenderness for a day or two',
    productIds: ['lemieux-iso-cell', 'alastin-ultra-calm-cleanser', 'eltamd-uv-physical'],
    officialUrl: 'https://www.advancedderm.com/services/cosmetic-dermatology/hair-scalp-treatments/prp-for-hair-loss',
    affiliateUrl: '',
    ctaLabel: 'View Treatment',
  },
  {
    id: 'botox',
    family: 'injectables',
    name: 'Botox Cosmetic',
    summary:
      'Botox softens expression lines such as forehead lines, frown lines, and crow’s feet. Xeomin is the other neuromodulator LaserAway lists. Topical peptides and daily SPF still do the between-visit work.',
    downtime: 'Little to none; avoid rubbing the area the same day',
    productIds: ['alastin-ultra-calm-cleanser', 'alastin-nectar', 'eltamd-uv-physical'],
    officialUrl: 'https://www.laseraway.com/services/botox/',
    affiliateUrl: '',
    ctaLabel: 'View Treatment',
  },
  {
    id: 'xeomin',
    family: 'injectables',
    name: 'Xeomin',
    summary:
      'Xeomin is a neuromodulator for dynamic wrinkles such as forehead lines, frown lines, and crow’s feet. A clinician chooses Xeomin or Botox during the consultation.',
    downtime: 'Little to none; avoid rubbing the area the same day',
    productIds: ['alastin-ultra-calm-cleanser', 'alastin-nectar', 'eltamd-uv-physical'],
    officialUrl: 'https://www.laseraway.com/services/xeomin/',
    affiliateUrl: '',
    ctaLabel: 'View Treatment',
  },
  {
    id: 'juvederm',
    family: 'injectables',
    name: 'Juvéderm',
    summary:
      'Hyaluronic acid filler for volume, folds, and facial contour. LaserAway uses different Juvéderm formulations for lips, smile lines, and cheeks.',
    downtime: 'Swelling or bruising for several days',
    productIds: ['alastin-ultra-calm-cleanser', 'alastin-nectar', 'lemieux-iso-cell', 'eltamd-uv-physical', 'lemieux-o2-calming'],
    officialUrl: 'https://www.laseraway.com/services/juvederm/',
    affiliateUrl: '',
    ctaLabel: 'View Treatment',
  },
  {
    id: 'lip-fillers',
    family: 'injectables',
    name: 'Lip Fillers',
    summary:
      'Lip filler for shape and volume. Swelling is expected for a few days, and richer actives wait until your clinician clears them.',
    downtime: 'Swelling for several days',
    productIds: ['alastin-ultra-calm-cleanser', 'lemieux-iso-cell', 'eltamd-uv-physical', 'lemieux-o2-calming'],
    officialUrl: 'https://www.laseraway.com/services/lip-injections/',
    affiliateUrl: '',
    ctaLabel: 'View Treatment',
  },
  {
    id: 'cheek-filler',
    family: 'injectables',
    name: 'Cheek & Contour Filler',
    summary:
      'Cheek filler for lift, contour, and midface volume. LaserAway’s cheek page describes hyaluronic acid filler, including Juvéderm Voluma XC.',
    downtime: 'Tenderness and swelling for several days',
    productIds: ['alastin-ultra-calm-cleanser', 'alastin-nectar', 'lemieux-iso-cell', 'eltamd-uv-physical', 'lemieux-o2-calming'],
    officialUrl: 'https://www.laseraway.com/services/juvederm/cheek-filler/',
    affiliateUrl: '',
    ctaLabel: 'View Treatment',
  },
  {
    id: "ultherapy",
    family: "facials",
    name: "Ultherapy Ultrasound Lifting",
    summary:
      "A nonsurgical ultrasound treatment from Merz Aesthetics that stimulates collagen to lift and tighten areas such as the brow, under the chin, and neck.",
    downtime: "Usually little to none; temporary redness, swelling, or tenderness can occur",
    productIds: ["alastin-restorative", "alastin-neck", "revision-dej", "eltamd-uv-clear"],
    officialUrl: "https://ultherapy.com/",
    affiliateUrl: '',
    ctaLabel: "View Treatment",
  },
  {
    id: "sofwave",
    family: "facials",
    name: "Sofwave Ultrasound Skin Tightening",
    summary:
      "A nonsurgical ultrasound treatment that delivers heat to the mid-dermis to stimulate collagen, elastin, and hyaluronic acid.",
    downtime: "Usually minimal; temporary redness or warmth can occur",
    productIds: ["obagi-elastiderm", "revision-dej", "alastin-neck", "eltamd-uv-clear"],
    officialUrl: "https://sofwave.com/providers/technologies/sofwave",
    affiliateUrl: '',
    ctaLabel: "View Treatment",
  },
  {
    id: "morpheus8",
    family: "facials",
    name: "Morpheus8 RF Microneedling",
    summary:
      "InMode’s fractional radiofrequency microneedling treatment for the face and body, used to improve the appearance of skin texture and firmness. A specific device within the broader RF microneedling category.",
    downtime: "Redness and swelling for several days; varies by treatment depth",
    productIds: ["alastin-ultra-calm-cleanser", "alastin-nectar", "skinceuticals-triple-lipid", "eltamd-uv-physical", "lemieux-o2-calming", "lemieux-egf-dna", "skinmedica-tns", "epicutis-lipid-serum", "epicutis-recovery-set"],
    officialUrl: "https://www.inmodemd.com/technologies/morpheus8-burst/",
    affiliateUrl: '',
    ctaLabel: "View Treatment",
  },
  {
    id: "sculptra",
    family: "injectables",
    name: "Sculptra Biostimulator",
    summary:
      "An injectable poly-L-lactic acid treatment from Galderma that gradually stimulates the body’s own collagen to soften facial wrinkles and contour deficiencies.",
    downtime: "Temporary swelling, tenderness, redness, or bruising at injection sites",
    productIds: ["alastin-ultra-calm-cleanser", "alastin-moisturizer", "eltamd-uv-clear", "lemieux-o2-calming"],
    officialUrl: "https://www.galderma.com/galderma-US/sculptra",
    affiliateUrl: '',
    ctaLabel: "View Treatment",
  },
  {
    id: "radiesse",
    family: "injectables",
    name: "Radiesse",
    summary:
      "An aesthetic injectable from Merz Aesthetics used for moderate to severe facial wrinkles and folds, with additional uses for the hands and décolleté depending on local approval.",
    downtime: "Temporary bruising, redness, swelling, or tenderness",
    productIds: ["alastin-ultra-calm-cleanser", "alastin-moisturizer", "eltamd-uv-clear", "lemieux-o2-calming"],
    officialUrl: "https://radiesse.com/",
    affiliateUrl: '',
    ctaLabel: "View Treatment",
  },
  {
    id: "profhilo",
    family: "injectables",
    name: "Profhilo Bio-Remodeling",
    summary:
      "An injectable hyaluronic acid treatment from IBSA Derma designed to improve skin hydration and address the appearance of skin laxity.",
    downtime: "Temporary small bumps, redness, or bruising at injection sites",
    productIds: ["lemieux-iso-cell", "alastin-moisturizer", "eltamd-uv-clear", "lemieux-o2-calming"],
    officialUrl: "https://ibsaderma.com/products/profhilo/",
    affiliateUrl: '',
    ctaLabel: "View Treatment",
  },
  {
    id: "rejuran",
    family: "injectables",
    name: "Rejuran Healer (PN)",
    summary:
      "A polynucleotide skin-booster injection from South Korea’s PharmaResearch, used to improve the appearance of skin texture and quality. Availability and regulatory approval vary by country.",
    downtime: "Temporary injection marks, redness, swelling, or bruising",
    productIds: ["alastin-ultra-calm-cleanser", "alastin-moisturizer", "eltamd-uv-clear", "lemieux-o2-calming"],
    officialUrl: "https://rejuran.co.kr/",
    affiliateUrl: '',
    ctaLabel: "View Treatment",
  },
  {
    id: "picoway",
    family: "lasers",
    name: "PicoWay Picosecond Laser",
    summary:
      "Candela’s picosecond laser for pigmentation, acne scars, wrinkles, and tattoo removal.",
    downtime: "Usually low; temporary redness or swelling can occur",
    productIds: ["skinceuticals-gentle-cleanser", "alastin-nectar", "skinceuticals-tnxa", "eltamd-uv-physical", "lemieux-o2-calming", "lemieux-egf-dna", "skinmedica-tns", "epicutis-lipid-serum"],
    officialUrl: "https://candelamedical.com/products/picoway/",
    affiliateUrl: '',
    ctaLabel: "View Treatment",
  },
  {
    id: "bbl-heroic",
    family: "lasers",
    name: "BBL HEROic BroadBand Light",
    summary:
      "Sciton’s BroadBand Light treatment for uneven pigmentation, visible redness, and other signs of sun exposure. A specific device related to the broader IPL photofacial category.",
    downtime: "Usually minimal; temporary redness or darkening of treated spots",
    productIds: ["skinceuticals-gentle-cleanser", "skinceuticals-ce-ferulic", "alastin-moisturizer", "eltamd-uv-clear", "lemieux-o2-calming"],
    officialUrl: "https://sciton.com/bbl-heroic/",
    affiliateUrl: '',
    ctaLabel: "View Treatment",
  },
  {
    id: "moxi",
    family: "lasers",
    name: "MOXI Laser",
    summary:
      "Sciton’s non-ablative fractional laser for early signs of sun damage, uneven tone, and skin aging.",
    downtime: "Usually minimal; temporary redness and a rough texture for a few days",
    productIds: ["alastin-ultra-calm-cleanser", "alastin-nectar", "skinceuticals-triple-lipid", "eltamd-uv-physical", "lemieux-o2-calming", "lemieux-egf-dna", "skinmedica-tns", "epicutis-lipid-serum", "epicutis-recovery-set"],
    officialUrl: "https://sciton.com/moxi/",
    affiliateUrl: '',
    ctaLabel: "View Treatment",
  },
]

function asHttpsUrl(value: string): string | undefined {
  const candidate = value.trim()
  if (!candidate) return undefined
  try {
    const url = new URL(candidate)
    if (url.protocol === 'https:') return url.toString()
  } catch {
    return undefined
  }
  return undefined
}

export function treatmentUrl(treatment: TreatmentSpotlight): string {
  return asHttpsUrl(treatment.affiliateUrl) ?? asHttpsUrl(treatment.officialUrl) ?? 'https://theglamaffair.com/'
}
