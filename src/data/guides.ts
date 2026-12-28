export interface GuideSource {
  label: string
  href: string
}

export interface Guide {
  id: string
  slug: string
  kicker: string
  title: string
  dek: string
  image: string
  imageAlt: string
  datePublished: string
  dateModified: string
  reviewed: string
  sections: { heading: string; body: string }[]
  sources: GuideSource[]
}

export const guides: Guide[] = [
  {
    id: 'medical-grade',
    slug: 'medical-grade-vs-drugstore-skincare',
    kicker: 'The edit',
    title: 'Medical-Grade vs. Department Store Skincare',
    dek: 'The difference is less about the marble counter and more about the formula, the evidence, and who stands behind the bottle.',
    image: '/images/guide-medical.jpg',
    imageAlt: 'Unbranded serum bottle and cream jar on pale stone',
    datePublished: '2026-12-28',
    dateModified: '2026-12-28',
    reviewed: 'December 28, 2026',
    sections: [
      {
        heading: 'What “medical-grade” usually means',
        body: 'In clinic language, medical-grade or professional skincare is formulated for higher concentrations of proven actives, tighter manufacturing standards, and use alongside procedures. Many of these lines are sold through physicians, licensed aestheticians, or the brand’s own clinical channel. A department-store cream can still be elegant and well made. The distinction is the job the formula is asked to do, and the testing behind that claim. “Medical-grade” itself is a marketing phrase, not an FDA product category. Cosmetics, over-the-counter drugs, and prescription drugs are regulated differently, and a sunscreen or acne treatment may be an over-the-counter drug even when it is sold beside a moisturizer.',
      },
      {
        heading: 'Where department-store formulas still belong',
        body: 'A gentle cleanser, a comfortable moisturizer, and a sunscreen you will actually wear every day can live anywhere. Texture, fragrance tolerance, and consistency matter. If a mass formula keeps your barrier calm, it is doing real work. Luxury, in this edit, is not a price. It is a routine that is coherent.',
      },
      {
        heading: 'How to read a clinical label',
        body: 'Look for the active, the percentage when it is published, and the skin type the brand names. Vitamin C, retinoids, peptides, niacinamide, and mineral filters each have a role. More actives in one night is not more luxury. Irritation is not a sign that a product is working harder.',
      },
      {
        heading: 'A practical way to choose',
        body: 'Start with the concern, not the logo. Pigment wants daily sunscreen and a tone strategy. Lines want retinoids or peptides, used consistently. A compromised barrier wants lipids before acids. If you are pregnant, nursing, or managing a skin condition, ask a licensed clinician before starting a new active. This guide is editorial, not a diagnosis.',
      },
    ],
    sources: [
      { label: 'U.S. Food and Drug Administration, Cosmetics', href: 'https://www.fda.gov/cosmetics' },
      { label: 'American Academy of Dermatology, skin care basics', href: 'https://www.aad.org/public/everyday-care/skin-care-secrets' },
    ],
  },
  {
    id: 'recovery',
    slug: 'skincare-after-laser-treatment',
    kicker: 'After the appointment',
    title: 'Post-Procedure Facial Recovery Protocol',
    dek: 'The days after a peel, laser, or microneedling session are when restraint looks the most expensive.',
    image: '/images/guide-recovery.jpg',
    imageAlt: 'Marble tray with cotton pads, water, cream, and folded towels',
    datePublished: '2026-12-28',
    dateModified: '2026-12-28',
    reviewed: 'December 28, 2026',
    sections: [
      {
        heading: 'Follow the clinician first',
        body: 'Your provider’s written aftercare outranks any editorial routine, including this one. Timing differs for a Hydrafacial, a fractional laser, RF microneedling, and a deeper peel. If instructions conflict, keep the clinic’s protocol and pause everything else.',
      },
      {
        heading: 'The first quiet days',
        body: 'Cleanse with a cream or non-foaming formula and lukewarm water. Skip scrubs, acids, retinoids, and high-strength vitamin C until the skin is comfortable and your clinician agrees. A mineral mist or a recovery peptide can sit in the middle of the routine. Seal with a bland, lipid-rich moisturizer if one is allowed.',
      },
      {
        heading: 'Sun is the complication',
        body: 'Freshly treated skin marks and burns more easily. Wear a broad-spectrum mineral sunscreen once your provider says sunscreen may resume, reapply, and use a hat outdoors. Heat, heavy sweating, and picking at flakes slow a graceful recovery.',
      },
      {
        heading: 'When to restart the full regimen',
        body: 'Antioxidants and retinoids return only when redness, tightness, and peeling have settled and the clinic clears them. Reintroduce one active at a time. If you see spreading redness, blistering, fever, or pain that is getting worse, contact the treating clinician promptly.',
      },
    ],
    sources: [
      { label: 'American Academy of Dermatology, cosmetic treatments', href: 'https://www.aad.org/public/cosmetic' },
      { label: 'American Academy of Dermatology, face washing', href: 'https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101' },
    ],
  },
  {
    id: 'layering',
    slug: 'how-to-layer-vitamin-c-peptides-retinol',
    kicker: 'The order of things',
    title: 'How to Layer Vitamin C, Peptides & Retinol',
    dek: 'Actives work best when each one has a shift, a texture, and a reason to be there.',
    image: '/images/guide-layering.jpg',
    imageAlt: 'Unbranded serum, cream jar, and sunscreen tube on ivory stone',
    datePublished: '2026-12-28',
    dateModified: '2026-12-28',
    reviewed: 'December 28, 2026',
    sections: [
      {
        heading: 'Morning: protect and brighten',
        body: 'Cleanse. Apply vitamin C to dry skin and let it settle. Peptides can follow if your complete routine includes them. Moisturize if the sunscreen is not already a cream. Finish with broad-spectrum SPF. Daylight is when antioxidant serums earn their place, because they support the work sunscreen starts.',
      },
      {
        heading: 'Evening: renew, then repair',
        body: 'Cleanse again. If you use a retinoid, apply a pea-sized amount to dry skin, avoiding the corners of the nose and the eye area unless the product directions say otherwise. Moisturizer goes last. Many people begin retinol two or three nights a week and increase only if the skin stays calm.',
      },
      {
        heading: 'What not to stack on night one',
        body: 'Vitamin C, a strong acid, and retinol in the same sitting is a common way to overwhelm the barrier. Peptides are generally the more flexible partner. If you are also using a salicylic treatment for congestion, give it its own moment and watch for dryness.',
      },
      {
        heading: 'Sensitive or freshly treated skin',
        body: 'Hold vitamin C and retinol. Keep the routine to a gentle cleanse, a calming or peptide step, moisturizer, and mineral SPF when sunscreen is allowed. Resume actives slowly. A shorter routine that you can keep is more luxurious than a crowded one you abandon.',
      },
    ],
    sources: [
      { label: 'American Academy of Dermatology, skin care basics', href: 'https://www.aad.org/public/everyday-care/skin-care-secrets' },
      { label: 'American Academy of Dermatology, face washing', href: 'https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101' },
    ],
  },
]

export function guideBySlug(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug)
}

export function guideHref(guide: Guide): string {
  return `/guides/${guide.slug}/`
}
