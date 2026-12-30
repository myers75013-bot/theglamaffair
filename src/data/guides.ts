export interface GuideSource {
  label: string
  href: string
}

export interface GuideLink {
  text: string
  href: string
  external?: boolean
  sponsored?: boolean
}

export type GuideInline = string | GuideLink

export type GuideBlock =
  | { type: 'p'; text: GuideInline[] }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: GuideInline[][] }
  | { type: 'note'; text: GuideInline[] }
  | {
      type: 'table'
      caption: string
      headers: string[]
      rows: string[][]
      note?: GuideInline[]
    }
  | { type: 'shop'; label: string; productIds: string[] }

export interface GuideSection {
  heading: string
  blocks: GuideBlock[]
}

export interface GuideFaq {
  question: string
  answer: GuideInline[]
}

export interface Guide {
  id: string
  slug: string
  kicker: string
  title: string
  h1: string
  seoTitle: string
  seoDescription: string
  dek: string
  image: string
  imageAlt: string
  datePublished: string
  dateModified: string
  published: string
  reviewed: string
  updated: string
  affiliateDisclosure: boolean
  path?: string
  related?: { href: string; label: string }[]
  opening: GuideInline[]
  sections: GuideSection[]
  faqs: GuideFaq[]
  sources: GuideSource[]
}

export function link(text: string, href: string): GuideLink {
  return { text, href }
}

export function ext(text: string, href: string): GuideLink {
  return { text, href, external: true }
}

const REVIEWED = 'December 30, 2026'
const UPDATED = 'December 30, 2026'

export const guides: Guide[] = [
  {
    id: 'medical-grade',
    slug: 'medical-grade-vs-drugstore-skincare',
    kicker: 'The edit',
    title: 'Medical-grade vs. drugstore skincare',
    h1: 'Medical-grade vs. drugstore skincare',
    seoTitle: 'Medical-Grade vs. Drugstore Skincare: Is It Worth It?',
    seoDescription:
      'See how medical-grade and drugstore skincare differ, what the FDA regulates, and when a higher-priced product may be worth adding to your routine.',
    dek: 'Judge the formula, the evidence, and your skin, not the counter where the bottle is sold.',
    image: '/images/guide-medical.jpg',
    imageAlt: 'Unbranded serum bottle and cream jar on pale stone',
    datePublished: '2026-12-28',
    dateModified: '2026-12-30',
    published: 'December 28, 2026',
    reviewed: REVIEWED,
    updated: UPDATED,
    affiliateDisclosure: true,
    opening: [
      '“Medical-grade” is a marketing term, not a separate category of skincare recognized by the U.S. Food and Drug Administration. Products sold through clinics can differ from drugstore products in formulation, supporting research, texture, and price, but those differences need to be judged product by product. Start with a routine built on gentle cleansing, moisturizer, and sunscreen, then consider paying more only when a specific product fits your skin concern and tolerance.',
    ],
    sections: [
      {
        heading: 'What does “medical-grade” skincare mean?',
        blocks: [
          {
            type: 'p',
            text: [
              'Clinics, brands, and retailers use “medical-grade,” “professional,” and “physician-dispensed” for products sold outside the mass aisle. Those phrases can describe a sales channel. They do not say whether a formula is a cosmetic, an over-the-counter drug, or a prescription drug. Follow your treating clinician if a product is part of care.',
            ],
          },
          { type: 'h3', text: 'Cosmetics, over-the-counter drugs, and prescription products' },
          {
            type: 'p',
            text: [
              'The ',
              ext(
                'FDA',
                'https://www.fda.gov/cosmetics/cosmetics-laws-regulations/it-cosmetic-drug-or-both-or-it-soap',
              ),
              ' classifies a product by its intended use, not by the store or clinic that sells it. A product intended to cleanse, beautify, or change appearance is generally a cosmetic. A product intended to treat or prevent disease, or to affect the structure or function of the body, is a drug. Some products are both, such as a moisturizer that is also a sunscreen. The same page explains that “cosmeceutical” has no meaning under the Federal Food, Drug, and Cosmetic Act.',
            ],
          },
          {
            type: 'p',
            text: [
              'Cosmetics are still subject to U.S. law. The ',
              ext(
                'FDA’s cosmetics overview',
                'https://www.fda.gov/cosmetics/cosmetics-laws-regulations/cosmetics-us-law',
              ),
              ' notes that cosmetics generally do not need premarket approval, except for color additives, and that the Modernization of Cosmetics Regulation Act of 2022 expanded FDA authority, including listing and adverse-event reporting. Over-the-counter drugs, including many sunscreens, may carry a Drug Facts panel. Prescription products are separate and should be used only as prescribed.',
            ],
          },
          {
            type: 'p',
            text: [
              'A cosmetic should not be described as “FDA approved.” Approval language belongs to products that have gone through the relevant drug or device process. A higher price, a clinic shelf, or the words “medical-grade” do not change that distinction.',
            ],
          },
          { type: 'h3', text: 'Where these products are sold' },
          {
            type: 'p',
            text: [
              'Physician offices, brand websites, specialty retailers, pharmacies, and supermarkets can overlap. A drugstore sunscreen can be an over-the-counter drug, and a clinic moisturizer can be a cosmetic. Read the label rather than assuming the channel decides the category.',
            ],
          },
        ],
      },
      {
        heading: 'Medical-grade and drugstore skincare compared',
        blocks: [
          {
            type: 'p',
            text: [
              'The table compares typical patterns. It is not a ranking, and it does not assign one strength or evidence level to every product in either group.',
            ],
          },
          {
            type: 'table',
            caption: 'Medical-grade vs. drugstore skincare',
            headers: ['Feature', 'Products marketed as medical-grade', 'Drugstore products'],
            rows: [
              [
                'Typical sales channels',
                'Clinics, brand sites, specialty retailers',
                'Pharmacies, supermarkets, mass retailers, and their websites',
              ],
              [
                'Regulatory category',
                'Cosmetic, OTC drug, or prescription drug, depending on the individual product',
                'Cosmetic or OTC drug, depending on the individual product',
              ],
              [
                'Ingredients and strengths',
                'Varies by formula; record published ingredients',
                'Varies by formula; record published ingredients',
              ],
              [
                'Supporting evidence',
                'Check studies for the specific product',
                'Check studies for the specific product',
              ],
              [
                'Fragrance, texture, and tolerance',
                'Check each label',
                'Check each label',
              ],
              ['Price and value', 'Compare price per ounce', 'Compare price per ounce'],
            ],
          },
          {
            type: 'p',
            text: [
              'Price per ounce helps because bottle sizes differ. It does not prove that a more expensive formula will suit your skin. A comfortable product you use consistently can be the better value.',
            ],
          },
        ],
      },
      {
        heading: 'Compare ingredients, not just labels',
        blocks: [
          { type: 'h3', text: 'Cleansers, moisturizers, and sunscreen' },
          {
            type: 'p',
            text: [
              'The ',
              ext(
                'American Academy of Dermatology',
                'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/selecting-anti-aging-products',
              ),
              ' describes sunscreen and moisturizer as the two most effective anti-aging products. It advises a sunscreen that is SPF 30 or higher, broad spectrum, and water resistant, and a moisturizer matched to skin type. Those products can come from a clinic or a drugstore if you will use them every day and they do not sting or burn.',
            ],
          },
          {
            type: 'p',
            text: [
              'The AAD’s ',
              ext(
                'sunscreen application guide',
                'https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen',
              ),
              ' places medication first, then moisturizer, then sunscreen, with makeup last. A tinted sunscreen with iron oxide can help protect against dark spots from visible light.',
            ],
          },
          { type: 'h3', text: 'Vitamin C, retinoids, and peptides' },
          {
            type: 'p',
            text: [
              'For a targeted serum, look for the named active, any published percentage, the rest of the ingredient list, and the skin type the brand describes. The AAD notes that over-the-counter retinol products are not required to disclose a standard percentage, so a missing number is not proof of weakness or strength. See ',
              ext(
                'retinoid or retinol',
                'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol',
              ),
              ' for how those products differ from prescription retinoids.',
            ],
          },
          {
            type: 'p',
            text: [
              'A Drug Facts panel identifies an over-the-counter drug and its active ingredient. A cosmetic ingredient list does not by itself prove a clinical result. Peptides are short chains of amino acids, and their effects depend on the specific peptide and formula. Do not assume every clinic serum is stronger, deeper-penetrating, or more tightly manufactured than every drugstore serum.',
            ],
          },
          {
            type: 'p',
            text: [
              'Prescription retinoids and other prescription treatments stay in a separate category. Do not swap a prescription for a cosmetic retinol, or the reverse, without asking the prescribing clinician. For a morning and evening order, see ',
              link(
                'how to layer vitamin C, peptides, and retinol',
                '/guides/how-to-layer-vitamin-c-peptides-retinol/',
              ),
              '. If you are comparing two premium vitamin C serums, read ',
              link(
                'SkinCeuticals C E Ferulic vs. Obagi Professional-C',
                '/guides/skinceuticals-vs-obagi-vitamin-c/',
              ),
              '.',
            ],
          },
        ],
      },
      {
        heading: 'When is it worth spending more?',
        blocks: [
          {
            type: 'p',
            text: [
              'A higher price may be worth considering when a specific formula matches a concern, publishes the ingredients you want to compare, and is comfortable to use as directed. It is harder to justify when the only difference is the sales channel. The AAD’s ',
              ext(
                'wrinkle remedies',
                'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/wrinkle-remedies',
              ),
              ' still start with daily sunscreen, moisturizer, and stopping products that sting or burn unless a clinician prescribed them.',
            ],
          },
          { type: 'h3', text: 'A simple way to mix both kinds of products' },
          {
            type: 'p',
            text: [
              'This is an editorial example, not a required routine. You might use a cleanser and moisturizer your skin already tolerates, a daily sunscreen you will wear, and at most one targeted serum from either channel. Stop a nonprescription serum if it stings, burns, or tingles.',
            ],
          },
          {
            type: 'p',
            text: [
              'The ',
              link('skin regimen finder', '/regimen-finder/'),
              ' can suggest a morning and evening order. It is a matching tool, not a diagnosis. Browse the ',
              link('medical-grade skincare edit', '/medical-grade-skincare/'),
              ' to compare named formulas. A catalog listing is not a claim that every item is superior to a drugstore product.',
            ],
          },
          {
            type: 'shop',
            label:
              'Optional catalog examples, not tested equivalents of drugstore products. Use only products your clinician has not asked you to pause.',
            productIds: ['skinceuticals-ce-ferulic', 'obagi-professional-c', 'eltamd-uv-clear'],
          },
          { type: 'h3', text: 'How to judge whether a product is working' },
          {
            type: 'p',
            text: [
              'Change one product at a time so you can tell what helped or irritated your skin. The AAD’s guide on ',
              ext(
                'maximizing anti-aging results',
                'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/maximize-anti-aging-products',
              ),
              ' says most products take at least six weeks, and sometimes up to three months, and that irritation is not evidence a product is working. If a nonprescription product stings, burns, or tingles, stop it and ask a clinician if the reaction continues.',
            ],
          },
        ],
      },
      {
        heading: 'When to see a dermatologist',
        blocks: [
          {
            type: 'p',
            text: [
              'See a dermatologist or other licensed clinician for persistent acne, rosacea, irritation, or pigment changes, and before starting new actives if you are pregnant or nursing. A routine does not diagnose or treat a medical condition. If you are considering a procedure, read the notes on ',
              link('aesthetic treatments', '/treatments/'),
              ' and discuss the plan with the clinician who will treat you.',
            ],
          },
          {
            type: 'p',
            text: [
              'Our ',
              link('editorial standards', '/about/'),
              ' explain how products are selected and how affiliate links work.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Is medical-grade skincare better than drugstore skincare?',
        answer: [
          'Not as a category. Compare the individual product, the published ingredients, and your skin’s response. Follow your treating clinician if you have a skin condition or a recent procedure.',
        ],
      },
      {
        question: 'Is “medical-grade” skincare a marketing term or a scam?',
        answer: [
          'It is a marketing term, not an FDA category. The phrase itself does not prove strength, evidence, or value. Judge the formula and the seller’s claims separately.',
        ],
      },
      {
        question: 'Is medical-grade skincare FDA approved?',
        answer: [
          'A cosmetic is not FDA approved simply because it is sold in a clinic or labeled medical-grade. Intended use decides whether a product is a cosmetic, a drug, or both. Ask a clinician about any prescription product, and read the current label.',
        ],
      },
      {
        question: 'Can you use medical-grade and drugstore skincare together?',
        answer: [
          'Yes, if the combination is comfortable and your clinician has not asked you to pause a product. Keep a cleanser, moisturizer, and sunscreen from either channel, and add one targeted serum at a time.',
        ],
      },
      {
        question: 'When should prescription skincare be considered?',
        answer: [
          'Consider a conversation with a dermatologist when acne, rosacea, pigment changes, or irritation persist, or when over-the-counter products are not enough. Prescription treatment is a clinical decision. Do not start, stop, or replace a prescription based on this guide.',
        ],
      },
    ],
    sources: [
      {
        label: 'FDA — Is It a Cosmetic, a Drug, or Both?',
        href: 'https://www.fda.gov/cosmetics/cosmetics-laws-regulations/it-cosmetic-drug-or-both-or-it-soap',
      },
      {
        label: 'FDA — Cosmetics & U.S. Law',
        href: 'https://www.fda.gov/cosmetics/cosmetics-laws-regulations/cosmetics-us-law',
      },
      {
        label: 'AAD — How to select anti-aging skin care products',
        href: 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/selecting-anti-aging-products',
      },
      {
        label: 'AAD — How to maximize results from anti-aging skin care products',
        href: 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/maximize-anti-aging-products',
      },
      {
        label: 'AAD — Retinoid or retinol?',
        href: 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol',
      },
      {
        label: 'AAD — Wrinkle remedies',
        href: 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/wrinkle-remedies',
      },
      {
        label: 'AAD — How to apply sunscreen',
        href: 'https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen',
      },
    ],
  },
  {
    id: 'layering',
    slug: 'how-to-layer-vitamin-c-peptides-retinol',
    kicker: 'The order of things',
    title: 'How to layer vitamin C, peptides, and retinol',
    h1: 'How to layer vitamin C, peptides, and retinol',
    seoTitle: 'How to Layer Vitamin C, Peptides, and Retinol',
    seoDescription:
      'A simple morning and evening order for vitamin C, peptides, and retinol, plus tips for beginners, sensitive skin, and other common ingredients.',
    dek: 'Give each active a shift, follow the label, and keep sunscreen at the end of the morning.',
    image: '/images/guide-layering.jpg',
    imageAlt: 'Unbranded serum, cream jar, and sunscreen tube on ivory stone',
    datePublished: '2026-12-28',
    dateModified: '2026-12-30',
    published: 'December 28, 2026',
    reviewed: REVIEWED,
    updated: UPDATED,
    affiliateDisclosure: true,
    opening: [
      'A simple way to layer these ingredients is to use vitamin C in the morning and retinol on selected evenings. Apply peptides in either routine if their label allows, finish the morning with broad-spectrum sunscreen, and follow each product’s directions whenever they differ. If your skin is sensitive, introduce one active at a time and simplify the routine if irritation develops.',
    ],
    sections: [
      {
        heading: 'What vitamin C, peptides, and retinol each do',
        blocks: [
          {
            type: 'p',
            text: [
              'Topical vitamin C, often as L-ascorbic acid, is used in morning routines as an antioxidant serum. ',
              ext(
                'Cleveland Clinic',
                'https://health.clevelandclinic.org/vitamin-c-serum',
              ),
              ' describes vitamin C serums as products that may help with the look of uneven tone. Vitamin C does not replace sunscreen. Finish the morning with broad-spectrum protection, as the ',
              ext(
                'AAD sunscreen guide',
                'https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen',
              ),
              ' describes.',
            ],
          },
          {
            type: 'p',
            text: [
              'Peptides are short chains of amino acids. What a peptide product does depends on the specific peptide and the finished formula. Follow the label for morning, evening, or both.',
            ],
          },
          {
            type: 'p',
            text: [
              'Retinol is a cosmetic retinoid sold over the counter. Prescription tretinoin is a different product and should be used only as the prescriber directs. The AAD’s page on ',
              ext(
                'retinoid or retinol',
                'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol',
              ),
              ' advises night use and daytime sun protection. Do not change a prescribed retinoid because of a cosmetic routine.',
            ],
          },
        ],
      },
      {
        heading: 'Morning skincare order',
        blocks: [
          {
            type: 'p',
            text: [
              'A practical morning order is to cleanse or rinse, apply vitamin C as the label directs, add an optional peptide serum if both labels allow it, moisturize if needed, and finish with broad-spectrum sunscreen. Makeup can follow. The AAD’s general order is medication, then moisturizer, then sunscreen, then makeup. If a label differs, follow the label and ask your clinician when directions conflict with care instructions.',
            ],
          },
          {
            type: 'p',
            text: [
              'No fixed waiting time is required between layers unless a label specifies one. An antioxidant serum is not a substitute for shade, clothing, or sunscreen. The AAD’s notes on ',
              ext(
                'sun-damaged skin',
                'https://www.aad.org/public/everyday-care/sun-protection/sun-damage-skin/wrinkles-sun-damage-can-be-treated',
              ),
              ' keep daily sun protection at the center of care.',
            ],
          },
        ],
      },
      {
        heading: 'Evening skincare order',
        blocks: [
          {
            type: 'p',
            text: [
              'In the evening, cleanse, apply retinol on the nights you use it and as the label directs, and moisturize. If you also use a peptide serum, follow both labels and separate the steps if irritation occurs.',
            ],
          },
          { type: 'h3', text: 'Evenings without retinol' },
          {
            type: 'p',
            text: [
              'On nights without retinol, keep the routine short: cleanse, an optional peptide step if the label allows, and moisturizer.',
            ],
          },
          { type: 'h3', text: 'Retinol before or after moisturizer' },
          {
            type: 'p',
            text: [
              'Follow the product label or the prescriber. A dermatologist may suggest moisturizer to reduce irritation from a retinoid. This guide does not invent a buffering schedule for prescription drugs. Ask the prescribing clinician before changing tretinoin or another prescription retinoid.',
            ],
          },
        ],
      },
      {
        heading: 'Layering combinations at a glance',
        blocks: [
          {
            type: 'table',
            caption: 'Morning and evening routine',
            headers: ['Step', 'Morning', 'Evening'],
            rows: [
              ['1', 'Cleanse or rinse', 'Cleanse'],
              [
                '2',
                'Vitamin C serum, as directed',
                'Retinol on selected evenings, as directed',
              ],
              [
                '3',
                'Optional peptide serum',
                'Optional peptide serum, if compatible with the labels',
              ],
              ['4', 'Moisturizer', 'Moisturizer'],
              [
                '5',
                'Broad-spectrum sunscreen, followed by makeup if used',
                'No sunscreen step needed at night',
              ],
            ],
          },
          {
            type: 'table',
            caption: 'Common combinations',
            headers: ['Combination', 'Suggested approach', 'Reason or source'],
            rows: [
              [
                'Vitamin C + peptides',
                'Same morning routine, if both labels allow',
                'Product directions',
              ],
              [
                'Vitamin C + retinol',
                'Vitamin C in the morning; retinol in the evening',
                'Limits the number of potentially irritating products used at once',
              ],
              [
                'Peptides + retinol',
                'Follow both labels; separate if irritation occurs',
                'Product directions and individual tolerance',
              ],
              [
                'Retinol + exfoliating acids',
                'Use on different evenings, especially when starting',
                'AAD: using several anti-aging products can irritate skin',
              ],
            ],
          },
          {
            type: 'p',
            text: [
              'Vitamin C and retinol do not always cancel each other out. Separating them is a practical way to limit irritation, not a rule every formula requires. Check the specific peptide product rather than assuming every peptide is interchangeable.',
            ],
          },
        ],
      },
      {
        heading: 'A gradual schedule for beginners',
        blocks: [
          {
            type: 'p',
            text: [
              'The weeks below are an editorial example, not a medical requirement. Start with cleanser, moisturizer, and sunscreen, then add one active at a time. The AAD says most products take at least six weeks, and sometimes up to three months, and that irritation is not proof a product is working. See ',
              ext(
                'how to maximize results',
                'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/maximize-anti-aging-products',
              ),
              '.',
            ],
          },
          {
            type: 'ul',
            items: [
              [
                'Example first step: cleanser, moisturizer, and daily sunscreen only, unless your clinician has already cleared an active.',
              ],
              [
                'Example next step: add either morning vitamin C or evening retinol, and follow that product’s directions.',
              ],
              [
                'Example later step: if the first active stays comfortable, add the other active, or a peptide serum if the label allows it.',
              ],
            ],
          },
          {
            type: 'p',
            text: [
              'You do not need all three actives. The ',
              link('skin regimen finder', '/regimen-finder/'),
              ' can suggest a shorter order. If you are comparing sales channels before you buy, read ',
              link(
                'medical-grade vs. drugstore skincare',
                '/guides/medical-grade-vs-drugstore-skincare/',
              ),
              '.',
            ],
          },
        ],
      },
      {
        heading: 'Adding hyaluronic acid, niacinamide, or exfoliating acids',
        blocks: [
          { type: 'h3', text: 'Hyaluronic acid and niacinamide' },
          {
            type: 'p',
            text: [
              'Keep the routine short. If a moisturizer already contains hyaluronic acid or niacinamide, you may not need a separate serum of the same ingredient.',
            ],
          },
          { type: 'h3', text: 'Exfoliating acids and acne treatments' },
          {
            type: 'p',
            text: [
              'If you use several potentially irritating products, give exfoliating acids their own evenings, especially while starting retinol. For tretinoin, defer to the prescriber.',
            ],
          },
          { type: 'h3', text: 'Copper peptides' },
          {
            type: 'p',
            text: [
              'Follow the manufacturer’s directions for a copper-peptide product, and ask a clinician if you are unsure how it fits with vitamin C, acids, or a retinoid.',
            ],
          },
        ],
      },
      {
        heading: 'Sensitive skin and recent procedures',
        blocks: [
          {
            type: 'p',
            text: [
              'If your skin is sensitive, introduce one active at a time. Stop a nonprescription product that stings, burns, or tingles, and contact a clinician if the reaction continues. After a facial laser or light treatment, pause actives until the treating clinician clears them. Read ',
              link('skincare after laser treatment', '/guides/skincare-after-laser-treatment/'),
              ' and follow the clinic’s written instructions first.',
            ],
          },
          {
            type: 'p',
            text: [
              'The AAD advises that retinoids should not be used during pregnancy, including prescription retinoids and over-the-counter retinol such as adapalene. If you are pregnant, trying to become pregnant, or breastfeeding, tell your obstetrician and dermatologist about the products you use. See ',
              ext(
                'pregnancy skin care',
                'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/pregnancy-skin-care',
              ),
              '. Ask a clinician before using other actives during pregnancy or breastfeeding.',
            ],
          },
          {
            type: 'p',
            text: [
              'If you want named examples after the routine is set, the ',
              link('medical-grade skincare edit', '/medical-grade-skincare/'),
              ' lists current catalog serums. For two vitamin C options, see ',
              link(
                'SkinCeuticals C E Ferulic vs. Obagi Professional-C',
                '/guides/skinceuticals-vs-obagi-vitamin-c/',
              ),
              '. Manufacturer pages for ',
              ext(
                'SkinCeuticals C E Ferulic',
                'https://www.skinceuticals.com/c-e-ferulic-with-15-l-ascorbic-acid-635494263008.html',
              ),
              ' and ',
              ext(
                'Obagi Professional-C Serum 20%',
                'https://www.obagi.com/products/professional-c-serum-20',
              ),
              ' describe morning use and sunscreen afterward. You do not need to buy either serum.',
            ],
          },
          {
            type: 'shop',
            label:
              'Optional catalog examples for readers who already want a named serum. You do not need to buy all three actives.',
            productIds: ['skinceuticals-ce-ferulic', 'obagi-professional-c', 'revision-retinol'],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can you use vitamin C, peptides, and retinol together?',
        answer: [
          'Many people use vitamin C in the morning and retinol on selected evenings, and add a peptide serum if the labels allow it. You do not need all three. Follow your clinician if your skin is sensitive or recently treated.',
        ],
      },
      {
        question: 'Does vitamin C or peptides go first?',
        answer: [
          'Follow the labels. A common morning order is vitamin C, then an optional peptide serum, then moisturizer and sunscreen. If a label says otherwise, the label wins.',
        ],
      },
      {
        question: 'Can I use vitamin C and retinol at night?',
        answer: [
          'A simple split is vitamin C in the morning and retinol in the evening. If another timing irritates your skin, separate them and ask a clinician if irritation continues.',
        ],
      },
      {
        question: 'Should retinol go before or after moisturizer?',
        answer: [
          'Follow the product label or the prescriber. A dermatologist may suggest moisturizer to reduce irritation. Do not change a prescription retinoid without asking the clinician who prescribed it.',
        ],
      },
      {
        question: 'Do I need to wait between skincare layers?',
        answer: [
          'No fixed waiting time is needed unless a product label specifies one. Keep the routine short if your skin is easily irritated.',
        ],
      },
      {
        question: 'Can I use retinol during pregnancy?',
        answer: [
          'The AAD advises that retinoids, including over-the-counter retinol, should not be used during pregnancy. Consult your obstetrician and dermatologist about pregnancy or breastfeeding before using retinol or other actives.',
        ],
      },
    ],
    sources: [
      {
        label: 'AAD — Retinoid or retinol?',
        href: 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol',
      },
      {
        label: 'AAD — How to maximize results from anti-aging skin care products',
        href: 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/maximize-anti-aging-products',
      },
      {
        label: 'AAD — How to apply sunscreen',
        href: 'https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen',
      },
      {
        label: 'AAD — Dermatologist-approved pregnancy skin care',
        href: 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/pregnancy-skin-care',
      },
      {
        label: 'AAD — How dermatologists treat sun-damaged skin',
        href: 'https://www.aad.org/public/everyday-care/sun-protection/sun-damage-skin/wrinkles-sun-damage-can-be-treated',
      },
      {
        label: 'Cleveland Clinic — What Can Vitamin C Do for Your Skin?',
        href: 'https://health.clevelandclinic.org/vitamin-c-serum',
      },
      {
        label: 'SkinCeuticals — C E Ferulic with 15% L-Ascorbic Acid',
        href: 'https://www.skinceuticals.com/c-e-ferulic-with-15-l-ascorbic-acid-635494263008.html',
      },
      {
        label: 'Obagi Medical — Professional-C Serum 20%',
        href: 'https://www.obagi.com/products/professional-c-serum-20',
      },
    ],
  },
  {
    id: 'vitamin-c-comparison',
    slug: 'skinceuticals-vs-obagi-vitamin-c',
    kicker: 'The comparison',
    title: 'SkinCeuticals C E Ferulic vs. Obagi Professional-C',
    h1: 'SkinCeuticals C E Ferulic vs. Obagi Professional-C',
    seoTitle: 'SkinCeuticals C E Ferulic vs. Obagi Professional-C',
    seoDescription:
      'Compare SkinCeuticals C E Ferulic and Obagi Professional-C by ingredients, vitamin C strength, skin type, packaging, and price before you choose.',
    dek: 'A current comparison of the reformulated SkinCeuticals serum and Obagi Professional-C, based on published U.S. labels.',
    image: '/images/guide-layering.jpg',
    imageAlt: 'Unbranded serum bottle beside a cream jar and sunscreen tube',
    datePublished: '2026-12-30',
    dateModified: '2026-12-30',
    published: 'December 30, 2026',
    reviewed: REVIEWED,
    updated: UPDATED,
    affiliateDisclosure: true,
    opening: [
      'SkinCeuticals C E Ferulic and Obagi Professional-C are both morning vitamin C serums made with L-ascorbic acid. C E Ferulic combines 15% vitamin C with vitamin E, ferulic acid, and two newer added ingredients, while Obagi Professional-C 20% combines 20% L-ascorbic acid with sodium hyaluronate. The better choice depends on your skin type, sensitivity to ingredients such as fragrance, and budget.',
    ],
    sections: [
      {
        heading: 'SkinCeuticals C E Ferulic and Obagi Professional-C at a glance',
        blocks: [
          {
            type: 'p',
            text: [
              'This comparison uses the current enhanced C E Ferulic formula and Obagi Professional-C Serum 20%. Prices are official U.S. prices checked on December 30, 2026. The editors have not tested both serums, and no head-to-head clinical comparison was verified.',
            ],
          },
          {
            type: 'table',
            caption: 'SkinCeuticals C E Ferulic and Obagi Professional-C Serum 20%',
            headers: ['Feature', 'SkinCeuticals C E Ferulic', 'Obagi Professional-C Serum 20%'],
            rows: [
              ['Vitamin C', '15% L-ascorbic acid', '20% L-ascorbic acid'],
              [
                'Other notable ingredients',
                '1% vitamin E, 0.5% ferulic acid, 0.3% carnosine, 1.0% Endophytol',
                'Sodium hyaluronate; the label also lists ascorbyl glucoside',
              ],
              [
                'Other available strengths',
                'Silymarin CF and Phloretin CF are separate serums',
                '10% and 15% are separate; Peptide Complex is different',
              ],
              [
                'Manufacturer-listed skin types',
                'Dry, normal, combination, sensitive, and dehydrated skin',
                'Normal to oily and combination skin',
              ],
              [
                'Fragrance and alcohol',
                'Manufacturer describes the formula as fragrance-free and alcohol-free',
                'Label lists fragrance and alcohol denat.',
              ],
              [
                'Packaging and storage',
                'Dropper bottle; use within 3–6 months after opening',
                'Dropper bottle; no more than 77°F; use within 3–6 months',
              ],
              [
                'Directions',
                'Morning, 4–5 drops on dry skin',
                'Morning, 5–7 drops before moisturizer',
              ],
              [
                'Price for 30 mL',
                '$185, official U.S. page, December 30, 2026',
                '$155, official U.S. page, December 30, 2026',
              ],
            ],
          },
        ],
      },
      {
        heading: 'How the formulas differ',
        blocks: [
          { type: 'h3', text: 'SkinCeuticals C E Ferulic: current formula' },
          {
            type: 'p',
            text: [
              'The current U.S. ',
              ext(
                'SkinCeuticals C E Ferulic',
                'https://www.skinceuticals.com/c-e-ferulic-with-15-l-ascorbic-acid-635494263008.html',
              ),
              ' page lists 15% L-ascorbic acid, 1% vitamin E, 0.5% ferulic acid, 0.3% carnosine, and 1.0% Endophytol. SkinCeuticals describes carnosine as a dipeptide of two amino acids and Endophytol as a dandelion root extract. Older comparisons that list only the original three ingredients describe the previous formula.',
            ],
          },
          {
            type: 'p',
            text: [
              'SkinCeuticals also lists the current formula as paraben-free, alcohol-free, fragrance-free, dye-free, and silicone-free. Brand claims about visible aging signs belong to the manufacturer and are not treated here as independent findings.',
            ],
          },
          { type: 'h3', text: 'Obagi Professional-C: 20% and other strengths' },
          {
            type: 'p',
            text: [
              'Obagi’s U.S. ',
              ext(
                'Professional-C Serum 20%',
                'https://www.obagi.com/products/professional-c-serum-20',
              ),
              ' page positions that serum for normal to oily skin and lists L-ascorbic acid and sodium hyaluronate. The ingredient list checked on December 30, 2026, also includes ascorbyl glucoside, alcohol denat., and fragrance.',
            ],
          },
          {
            type: 'p',
            text: [
              'Obagi’s U.S. ',
              ext(
                'Professional-C Serum 10%',
                'https://www.obagi.com/products/professional-c-serum-10',
              ),
              ' page listed $115 for 1.0 oz for dry to sensitive skin, and that label lists fragrance. The 15% serum was live at ',
              ext(
                'Obagi Professional-C Serum 15%',
                'https://www.obagi.com/products/professional-c-serum',
              ),
              ', at $130 for 1.0 oz, with alcohol denat. and fragrance. Professional-C Peptide Complex is a separate serum.',
            ],
          },
          { type: 'h3', text: 'Does a higher percentage mean a better serum?' },
          {
            type: 'p',
            text: [
              'A higher percentage does not establish which finished serum will suit a given person. Texture, supporting ingredients, fragrance, alcohol, and tolerance all matter. ',
              ext(
                'Cleveland Clinic',
                'https://health.clevelandclinic.org/vitamin-c-serum',
              ),
              ' discusses topical vitamin C and does not rank these brands. Stop use and consult a clinician if irritation is significant.',
            ],
          },
        ],
      },
      {
        heading: 'Which serum suits your skin type?',
        blocks: [
          { type: 'h3', text: 'Dry or normal skin' },
          {
            type: 'p',
            text: [
              'SkinCeuticals lists C E Ferulic for dry, normal, combination, sensitive, sensitized, and dehydrated skin. That is the manufacturer’s positioning, not a guarantee of tolerance.',
            ],
          },
          { type: 'h3', text: 'Oily or combination skin' },
          {
            type: 'p',
            text: [
              'Obagi positions Professional-C 20% for normal to oily and combination skin. Combination skin is also named on the SkinCeuticals page, so the brand lists are a starting point. Ask a clinician if you have a diagnosed skin condition.',
            ],
          },
          { type: 'h3', text: 'Sensitive skin and fragrance' },
          {
            type: 'p',
            text: [
              'SkinCeuticals describes the current formula as fragrance-free and alcohol-free, and says some sensitive skin may still have difficulty. Obagi 20% and 10% list fragrance. Check the current label. If tingling becomes severe, Obagi says to stop use and consult a doctor.',
            ],
          },
        ],
      },
      {
        heading: 'Packaging, storage, and changes in color',
        blocks: [
          {
            type: 'p',
            text: [
              'Both manufacturers’ directions call for dispensed drops, and the catalog bottles are dropper bottles. SkinCeuticals directs 4 to 5 drops. Obagi directs 5 to 7 drops. Those are label directions. Follow the bottle you buy.',
            ],
          },
          {
            type: 'p',
            text: [
              'Both manufacturers recommend using an opened bottle within about 3 to 6 months. Obagi 20% says to store the serum out of direct sunlight at no more than 77°F (25°C). A storage temperature was not stated on the SkinCeuticals U.S. page checked on December 30, 2026.',
            ],
          },
          {
            type: 'p',
            text: [
              'SkinCeuticals says the current formula can range from relatively clear to pale yellow to amber and may darken, and that darkening does not mean it has become ineffective. If a serum irritates your skin, stop using it and ask a clinician.',
            ],
          },
        ],
      },
      {
        heading: 'Price and value',
        blocks: [
          {
            type: 'p',
            text: [
              'On December 30, 2026, SkinCeuticals listed C E Ferulic at $185 for 30 ml, and Obagi listed Professional-C 20% at $155 for 1.0 oz. Prices can change.',
            ],
          },
          {
            type: 'p',
            text: [
              'Our catalog cards for ',
              link('SkinCeuticals C E Ferulic', '/medical-grade-skincare/#skinceuticals-ce-ferulic'),
              ' and ',
              link('Obagi Professional-C Serum 20%', '/medical-grade-skincare/#obagi-professional-c'),
              ' keep the product name, size, and typical retail price. See ',
              link('how we handle affiliate links', '/about/'),
              '.',
            ],
          },
        ],
      },
      {
        heading: 'How to use either serum',
        blocks: [
          {
            type: 'p',
            text: [
              'Both manufacturers direct morning use after cleansing, then sunscreen. SkinCeuticals says 4 to 5 drops on dry skin. Obagi says 5 to 7 drops before moisturizer. Use one serum unless a clinician advises otherwise.',
            ],
          },
          {
            type: 'p',
            text: [
              'For retinol at night, read ',
              link(
                'how to layer vitamin C, peptides, and retinol',
                '/guides/how-to-layer-vitamin-c-peptides-retinol/',
              ),
              '. The AAD’s notes on ',
              ext(
                'maximizing anti-aging results',
                'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/maximize-anti-aging-products',
              ),
              ' still apply: start with one product, and stop a nonprescription product that stings, burns, or tingles.',
            ],
          },
          {
            type: 'p',
            text: [
              'SkinCeuticals says C E Ferulic was tested after professional laser treatments and to consult a physician for individual care. That is not general aftercare advice. After a laser treatment, follow the treating clinician and read ',
              link('skincare after laser treatment', '/guides/skincare-after-laser-treatment/'),
              '.',
            ],
          },
        ],
      },
      {
        heading: 'Which one should you choose?',
        blocks: [
          {
            type: 'p',
            text: [
              'If you want a fragrance-free, alcohol-free formula, the current SkinCeuticals label may be the closer published match. If your skin is normal to oily and you tolerate fragrance and denatured alcohol, Obagi Professional-C 20% may be the closer match. These are conditional notes, not a clinical ranking.',
            ],
          },
          {
            type: 'p',
            text: [
              'Neither serum is presented here as clinically superior. If you are pregnant, nursing, managing a skin condition, or recently treated with a laser, ask your clinician before starting either product. See also ',
              link(
                'medical-grade vs. drugstore skincare',
                '/guides/medical-grade-vs-drugstore-skincare/',
              ),
              ' and the ',
              link('skin regimen finder', '/regimen-finder/'),
              '.',
            ],
          },
          {
            type: 'shop',
            label:
              'Shopping buttons use the existing catalog links. Commission does not decide the comparison above.',
            productIds: ['skinceuticals-ce-ferulic', 'obagi-professional-c'],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Is SkinCeuticals C E Ferulic better than Obagi Professional-C?',
        answer: [
          'This comparison does not find one serum clinically superior. They differ in formula, fragrance, skin-type positioning, and price. Ask your clinician if you have sensitive skin or a recent procedure.',
        ],
      },
      {
        question: 'What changed in the new SkinCeuticals C E Ferulic formula?',
        answer: [
          'SkinCeuticals says the current formula keeps 15% L-ascorbic acid, 1% vitamin E, and 0.5% ferulic acid, and adds 0.3% carnosine and 1.0% Endophytol.',
        ],
      },
      {
        question: 'Which Obagi Professional-C strength should a beginner consider?',
        answer: [
          'Obagi positions 10% for dry to sensitive skin, 15% for normal to combination skin, and 20% for normal to oily skin. Ask a clinician which strength, if any, fits.',
        ],
      },
      {
        question: 'Does either serum contain fragrance?',
        answer: [
          'SkinCeuticals describes the current C E Ferulic formula as fragrance-free. Obagi Professional-C 20%, 15%, and 10% labels checked on December 30, 2026, list fragrance.',
        ],
      },
      {
        question: 'Can I use either serum with retinol?',
        answer: [
          'A common split is vitamin C in the morning and retinol in the evening. Follow both labels and your clinician, especially if you use prescription tretinoin.',
        ],
      },
      {
        question: 'Is it normal for vitamin C serum to change color?',
        answer: [
          'SkinCeuticals says the serum may darken and that darkening does not mean it is ineffective. Stop use if it irritates your skin.',
        ],
      },
    ],
    sources: [
      {
        label: 'SkinCeuticals — C E Ferulic with 15% L-Ascorbic Acid',
        href: 'https://www.skinceuticals.com/c-e-ferulic-with-15-l-ascorbic-acid-635494263008.html',
      },
      {
        label: 'Obagi Medical — Professional-C Serum 20%',
        href: 'https://www.obagi.com/products/professional-c-serum-20',
      },
      {
        label: 'Obagi Medical — Professional-C Serum 10%',
        href: 'https://www.obagi.com/products/professional-c-serum-10',
      },
      {
        label: 'Cleveland Clinic — What Can Vitamin C Do for Your Skin?',
        href: 'https://health.clevelandclinic.org/vitamin-c-serum',
      },
      {
        label: 'AAD — How to maximize results from anti-aging skin care products',
        href: 'https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/maximize-anti-aging-products',
      },
    ],
  },
  {
    id: 'recovery',
    slug: 'skincare-after-laser-treatment',
    kicker: 'After the appointment',
    title: 'Skincare after laser treatment',
    h1: 'Skincare after laser treatment',
    seoTitle: 'Skincare After Laser Treatment: Recovery Guide',
    seoDescription:
      'Learn what skincare to use after a facial laser treatment, what to avoid while healing, and when to ask your clinician about restarting actives.',
    dek: 'Keep the routine simple, protect healing skin, and let the treating clinician set the timing.',
    image: '/images/guide-recovery.jpg',
    imageAlt: 'Marble tray with cotton pads, water, cream, and folded towels',
    datePublished: '2026-12-28',
    dateModified: '2026-12-30',
    published: 'December 28, 2026',
    reviewed: REVIEWED,
    updated: UPDATED,
    affiliateDisclosure: false,
    opening: [
      'After a facial laser treatment, keep skincare simple and follow the written instructions from the clinician who treated you. Early care usually centers on gentle cleansing, a clinician-approved ointment or moisturizer, and protection from the sun, while active ingredients wait until your clinician clears them. Recovery time varies with the type and intensity of the treatment, so use the stages below as a guide to discuss with your provider.',
    ],
    sections: [
      {
        heading: 'Your clinician’s aftercare instructions come first',
        blocks: [
          {
            type: 'p',
            text: [
              'Written aftercare from the clinician who treated you outranks any general guide, including this one. If a label or online routine conflicts with those instructions, keep the clinic’s protocol. This page is about facial laser and light treatments, not laser hair removal, eye lasers, or vein lasers.',
            ],
          },
          {
            type: 'p',
            text: [
              'For an overview of devices, see ',
              link('laser facial treatments', '/treatments/laser/'),
              '. The ',
              link('PRP treatments', '/treatments/prp/'),
              ' page covers a different procedure family. Ask ',
              link('cosmetic dermatologists and specialists', '/doctors/'),
              ' when you need a clinician. Some directory placements are paid and labeled; a listing is not a medical recommendation.',
            ],
          },
        ],
      },
      {
        heading: 'How recovery differs by treatment',
        blocks: [
          { type: 'h3', text: 'Non-ablative lasers' },
          {
            type: 'p',
            text: [
              'Non-ablative lasers heat tissue without removing the outer layer of skin in the way ablative resurfacing does. ',
              ext('Mayo Clinic', 'https://www.mayoclinic.org/tests-procedures/laser-resurfacing/about/pac-20385114'),
              ' says recovery after nonablative laser resurfacing is very short and that people can typically resume usual activities and their usual skin routine right away. Timing still depends on the procedure and the clinician.',
            ],
          },
          {
            type: 'p',
            text: [
              'MOXI is one example of a non-ablative fractional laser. ',
              ext('Sciton', 'https://sciton.com/moxi/'),
              ' describes MOXI as a 1927 nm treatment. ',
              ext('Super MOXI', 'https://sciton.com/treatment/super-moxi/'),
              ' is a newer version. Ask which device a clinic will use, and follow that clinic’s aftercare. For a side-by-side look at the devices, read ',
              link('MOXI vs. BBL', '/treatments/laser/moxi-vs-bbl/'),
              '.',
            ],
          },
          { type: 'h3', text: 'BBL and other pulsed light treatments' },
          {
            type: 'p',
            text: [
              'BBL, or BroadBand Light, is a pulsed-light treatment rather than a laser. ',
              ext('Sciton’s BBL HEROic page', 'https://sciton.com/treatment/bbl-heroic/'),
              ' says patients can typically resume normal activities immediately, that skin may feel sensitive like a sunburn, and that pigmented areas may darken during healing. Sciton also says to follow the provider, avoid direct sun, and wear sunscreen.',
            ],
          },
          { type: 'h3', text: 'Ablative and fractional ablative lasers' },
          {
            type: 'p',
            text: [
              'Ablative resurfacing needs a longer wound-care period. Mayo Clinic says the skin will likely be swollen and itchy, that a thick ointment and sometimes a dressing are used, that new skin usually covers the area in 7 to 10 days, and that full recovery takes at least a month. Mayo advises against irritating products such as cosmetics during that time, and against situations that raise infection risk. Always use sun protection afterward.',
            ],
          },
          {
            type: 'p',
            text: [
              'Cleveland Clinic’s ',
              ext(
                'laser skin resurfacing',
                'https://my.clevelandclinic.org/health/treatments/11015-laser-skin-resurfacing',
              ),
              ' page describes redness, swelling, and possible oozing or blistering, and says not to pick at crusts. Recovery times vary by laser type. Follow your own clinician.',
            ],
          },
        ],
      },
      {
        heading: 'A stage-by-stage post-laser skincare routine',
        blocks: [
          { type: 'h3', text: 'The first hours and days' },
          {
            type: 'p',
            text: [
              'Wash your hands before touching the treated area. Use only products the clinic approved. If washing is allowed, the AAD’s ',
              ext(
                'face washing guide',
                'https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101',
              ),
              ' favors a gentle cleanser, lukewarm water, and no scrubbing. Do not pick at flakes or crusts. A mist or peptide serum is not a necessary recovery step.',
            ],
          },
          { type: 'h3', text: 'While the skin is flaking or still sensitive' },
          {
            type: 'p',
            text: [
              'Keep to the bland routine the clinic recommended. Cleveland Clinic notes that skin may become dry and peel after laser resurfacing, and that new skin can look pink at first. Spreading redness, blistering, fever, or worsening pain is a reason to contact the treating clinician.',
            ],
          },
          { type: 'h3', text: 'Returning to active skincare' },
          {
            type: 'p',
            text: [
              'There is no universal countdown for restarting retinol, acids, or vitamin C. Mayo Clinic notes that some nonablative treatments allow a quick return to the usual routine, while ablative resurfacing takes longer. Ask your clinician what applies to your treatment. When you are cleared, reintroduce one product at a time, and contact the clinic if irritation persists.',
            ],
          },
          {
            type: 'p',
            text: [
              'Once actives are allowed again, the order in ',
              link(
                'how to layer vitamin C, peptides, and retinol',
                '/guides/how-to-layer-vitamin-c-peptides-retinol/',
              ),
              ' can help you restart slowly.',
            ],
          },
        ],
      },
      {
        heading: 'Which products to use, pause, or ask about',
        blocks: [
          {
            type: 'table',
            caption: 'Products by recovery stage',
            note: [
              'The treating clinician’s instructions override these general stages.',
            ],
            headers: ['Product', 'During early healing', 'As skin heals', 'Return to normal routine'],
            rows: [
              [
                'Cleanser',
                'Only what the clinic recommends; lukewarm water if washing is allowed',
                'Gentle, fragrance-free cleanser without scrubbing',
                'Resume usual gentle cleanser',
              ],
              [
                'Ointment or moisturizer',
                'Clinic-approved ointment or simple moisturizer',
                'Simple moisturizer as needed',
                'Usual moisturizer, if tolerated',
              ],
              [
                'Sunscreen',
                'Shade and hats; add sunscreen when the clinician says it may be applied',
                'Broad-spectrum SPF 30 or higher, plus shade',
                'Daily sun protection',
              ],
              [
                'Retinol and other retinoids',
                'Pause',
                'Continue to pause until cleared',
                'Restart one product at a time after clearance',
              ],
              [
                'Exfoliating acids and scrubs',
                'Avoid',
                'Avoid',
                'Reintroduce after clearance, separately from other actives',
              ],
              [
                'Vitamin C and other serums',
                'Pause unless the clinician specifically includes one',
                'Ask the clinician',
                'Resume after clearance and label directions',
              ],
              [
                'Makeup',
                'Avoid',
                'Wait for clinician clearance',
                'Use clean application tools',
              ],
            ],
          },
          {
            type: 'p',
            text: [
              'Mineral sunscreen is one option once sunscreen is allowed. It is not a universal requirement. Do not choose a product because it is described as speeding healing or preventing complications.',
            ],
          },
        ],
      },
      {
        heading: 'Sun protection, makeup, heat, and exercise',
        blocks: [
          {
            type: 'p',
            text: [
              'Use shade and a wide-brimmed hat, and add broad-spectrum sunscreen when the clinician says it may be applied. The AAD’s ',
              ext(
                'sunscreen guide',
                'https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen',
              ),
              ' covers application once sunscreen belongs in the routine. There is no single number of days that fits every treatment.',
            ],
          },
          {
            type: 'p',
            text: [
              'Makeup and sweating depend on the procedure. Mayo Clinic advises against cosmetics while ablative skin is healing. Ask your clinic when makeup, exercise, and heavy sweating can resume.',
            ],
          },
        ],
      },
      {
        heading: 'Extra care for sensitive skin, rosacea, and darker skin tones',
        blocks: [
          {
            type: 'p',
            text: [
              'Keep the routine bland until the clinician clears the next step. Mayo Clinic notes that laser resurfacing can make treated skin darker or lighter, and that people with brown or Black skin have a higher risk of long-term color changes. Cleveland Clinic likewise notes a greater risk of darker pigmentation in darker skin tones.',
            ],
          },
          {
            type: 'p',
            text: [
              'Mayo Clinic says that after laser resurfacing, daily moisturizer and sunscreen of at least SPF 30 matter, and that tinted sunscreens with iron oxide and titanium dioxide can help protect against melasma and postinflammatory hyperpigmentation. Ask your clinician which sunscreen to use on healing skin.',
            ],
          },
        ],
      },
      {
        heading: 'Warning signs: when to contact your clinician',
        blocks: [
          {
            type: 'p',
            text: [
              'Contact the treating clinician promptly if you notice any of the following:',
            ],
          },
          {
            type: 'ul',
            items: [
              ['Spreading redness'],
              ['Blistering'],
              ['Fever'],
              ['Pain that is getting worse'],
            ],
          },
          {
            type: 'p',
            text: [
              'Mayo Clinic lists infection among the risks of laser resurfacing. Tell the clinic about other changes that worry you. Seek emergency care for severe symptoms.',
            ],
          },
        ],
      },
      {
        heading: 'What changes after a chemical peel or microneedling?',
        blocks: [
          {
            type: 'p',
            text: [
              'Chemical peels and microneedling are not laser treatments, but the same first rule applies: follow the clinician who performed the procedure. Early care is usually bland, sun protection matters, and actives wait until that clinician clears them. Ask for written instructions rather than borrowing a laser timeline. If you are comparing facial procedures, read ',
              link('PRP facial vs. microneedling', '/treatments/prp/prp-facial-vs-microneedling/'),
              '. The ',
              link('medical-grade skincare edit', '/medical-grade-skincare/'),
              ' is only a catalog.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'What skincare can I use immediately after a laser treatment?',
        answer: [
          'Use only what the treating clinician approved. Early care often centers on gentle cleansing if washing is allowed, a clinician-approved ointment or moisturizer, and sun protection.',
        ],
      },
      {
        question: 'When can I restart retinol after laser treatment?',
        answer: [
          'Ask the clinician who treated you. There is no universal restart date. Restart one product at a time after clearance.',
        ],
      },
      {
        question: 'When can I use vitamin C or exfoliating acids again?',
        answer: [
          'Pause them unless your clinician specifically includes one. Resume only after clearance, and follow the product label.',
        ],
      },
      {
        question: 'When can I wear makeup after laser treatment?',
        answer: [
          'Wait for your clinician’s clearance. Mayo Clinic advises against cosmetics while ablative skin is healing. Use clean tools when makeup is allowed.',
        ],
      },
      {
        question: 'How long should I avoid the sun after laser treatment?',
        answer: [
          'Protect treated skin from the sun and follow the clinic’s timing. Daily sun protection continues after the skin has healed.',
        ],
      },
      {
        question: 'Is flaking normal after a laser treatment?',
        answer: [
          'Flaking or peeling can occur as some laser-treated skin heals. Do not pick at flakes or crusts. Contact the treating clinician if redness spreads, blisters appear, you develop a fever, or pain worsens.',
        ],
      },
    ],
    sources: [
      {
        label: 'Mayo Clinic — Laser resurfacing',
        href: 'https://www.mayoclinic.org/tests-procedures/laser-resurfacing/about/pac-20385114',
      },
      {
        label: 'Cleveland Clinic — Laser Skin Resurfacing',
        href: 'https://my.clevelandclinic.org/health/treatments/11015-laser-skin-resurfacing',
      },
      {
        label: 'AAD — How to apply sunscreen',
        href: 'https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen',
      },
      {
        label: 'AAD — Face washing 101',
        href: 'https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101',
      },
      {
        label: 'Sciton — MOXI Laser',
        href: 'https://sciton.com/moxi/',
      },
      {
        label: 'Sciton — Super MOXI',
        href: 'https://sciton.com/treatment/super-moxi/',
      },
      {
        label: 'Sciton — BBL HEROic Treatment',
        href: 'https://sciton.com/treatment/bbl-heroic/',
      },
    ],
  },
  {
    id: 'choose-doctor',
    slug: 'how-to-choose-an-aesthetic-doctor',
    kicker: 'Before you book',
    title: 'How to choose an aesthetic doctor',
    h1: 'How to choose an aesthetic doctor and check their credentials',
    seoTitle: 'How to Choose an Aesthetic Doctor and Check Credentials',
    seoDescription:
      'Learn how to check a cosmetic dermatologist’s license and board certification, confirm who will treat you, and prepare questions for a consultation.',
    dek: 'A practical checklist for licenses, board certification, and the person who will actually treat you.',
    image: '/images/guide-medical.jpg',
    imageAlt: 'A calm clinical setting prepared for a consultation',
    datePublished: '2026-12-30',
    dateModified: '2026-12-30',
    published: 'December 30, 2026',
    reviewed: REVIEWED,
    updated: UPDATED,
    affiliateDisclosure: false,
    related: [
      { href: '/treatments/laser/moxi-vs-bbl/', label: 'MOXI vs. BBL' },
      { href: '/treatments/injectables/botox-vs-xeomin/', label: 'Botox vs. Xeomin' },
      { href: '/treatments/prp/prp-facial-vs-microneedling/', label: 'PRP facial vs. microneedling' },
    ],
    opening: [
      'To choose an aesthetic doctor, verify the person’s medical license with the regulator where the treatment will take place, then check board certification or specialist registration with the organization that issued it. Confirm who will actually perform your procedure and ask about their experience with that treatment and with your skin type. Before booking, make sure you understand the risks, alternatives, total cost, and who to contact if something goes wrong.',
    ],
    sections: [
      {
        heading: 'Understand the different types of aesthetic providers',
        blocks: [
          {
            type: 'p',
            text: [
              'Titles on a website are a starting point. Check what training the person has for the procedure you want, and whether a regulator currently allows that person to perform it where you will be treated. Credentials do not guarantee a good outcome. They do help you check identity, license status, and specialty training before you book.',
            ],
          },
          { type: 'h3', text: 'Dermatologists and cosmetic dermatology' },
          {
            type: 'p',
            text: [
              'A dermatologist is a physician trained in skin, hair, and nails. Cosmetic dermatology is an area of practice within that work, or a focus a doctor may describe on a website. The American Academy of Dermatology’s guide on ',
              ext('how to select a dermatologist', 'https://www.aad.org/public/fad/how-to-select-a-derm'),
              ' tells readers to look past a marketing title and check the underlying dermatology certification. A doctor who offers cosmetic visits still needs the license and specialty training that match the care being offered.',
            ],
          },
          { type: 'h3', text: 'Plastic surgeons and other physicians' },
          {
            type: 'p',
            text: [
              'Plastic surgeons and physicians in other specialties may perform aesthetic procedures. Being outside dermatology does not, by itself, mean a physician is unqualified. Ask what training that physician has for the specific procedure, and check the specialty board named. If a directory note says an aesthetic doctor is not a consultant dermatologist or plastic surgeon, keep that precision and verify the credentials actually claimed.',
            ],
          },
          { type: 'h3', text: 'Nurses, physician assistants, and aestheticians' },
          {
            type: 'p',
            text: [
              'At many clinics, a nurse, physician assistant, or another licensed professional performs the treatment. Rules about who may inject, use a laser, or supervise care differ by location. Ask for the name, role, and license of the person who will treat you. This guide does not decide what local law allows. Ask the treating clinician and the relevant regulator.',
            ],
          },
        ],
      },
      {
        heading: 'Step 1: Check the medical license',
        blocks: [
          {
            type: 'p',
            text: [
              'Search the regulator with the person’s full name and, if you have it, the license number. Look for active status, restrictions, and any public disciplinary information. A license is the basic permission to practice. The American Board of Dermatology explains that ',
              ext(
                'being certified is not the same as being licensed',
                'https://www.abderm.org/public/what-does-it-mean-to-be-board-certified-by-the-abd',
              ),
              ': licensure sets minimum requirements to practice medicine, while board certification is a separate, voluntary specialty credential.',
            ],
          },
          {
            type: 'p',
            text: [
              'In the United States, find the relevant state medical board through the Federation of State Medical Boards’ ',
              ext('Contact a State Medical Board', 'https://fsmb.org/contact-a-state-medical-board'),
              ' page. The ',
              ext('Texas Medical Board', 'https://www.tmb.texas.gov/'),
              ' is one example. Use the board for the state where treatment will happen, and check again if the doctor practices in more than one state.',
            ],
          },
        ],
      },
      {
        heading: 'Step 2: Check board certification',
        blocks: [
          {
            type: 'p',
            text: [
              'For U.S. dermatologists, the AAD says to look for certification by the American Board of Dermatology, the American Osteopathic Board of Dermatology, or the Royal College of Physicians and Surgeons of Canada. The AAD also says the letters FAAD mean Fellow of the American Academy of Dermatology and indicate that the dermatologist is board certified. If those letters are missing, that alone is not a final answer. Verify directly.',
            ],
          },
          {
            type: 'p',
            text: [
              'Use the American Board of Dermatology’s ',
              ext('Dermatologist Search', 'https://www.abderm.org/public/dermatologist-search'),
              ' or its page on ',
              ext(
                'whether a dermatologist is board certified',
                'https://www.abderm.org/public/is-my-dermatologist-board-certified',
              ),
              '. If the name is not listed, the ABD points readers to ',
              ext('ABMS Certification Matters', 'https://www.certificationmatters.org/'),
              '. Ask for the exact name of any board the doctor lists. The certifying body matters.',
            ],
          },
          {
            type: 'table',
            caption: 'Credential-checking checklist',
            headers: ['What to check', 'Where to check', 'What to record'],
            rows: [
              [
                'U.S. medical license',
                'State medical board; locate it through FSMB',
                'License status and any public disciplinary action',
              ],
              [
                'U.S. dermatology board certification',
                'American Board of Dermatology, or the certifying osteopathic board',
                'Certifying board and certification status',
              ],
              [
                'Other U.S. medical specialties',
                'ABMS Certification Matters or the named specialty board',
                'Specialty and certification status',
              ],
              ['UK doctor', 'General Medical Council', 'Registration status and specialist information'],
              ['Dubai doctor', 'Dubai Health Authority medical registry', 'License and specialty'],
              [
                'Person performing the procedure',
                'The clinic and that person’s professional regulator',
                'Name, role, license, and relevant experience',
              ],
            ],
          },
        ],
      },
      {
        heading: 'Step 3: Match experience to your procedure',
        blocks: [
          {
            type: 'p',
            text: [
              'A license and a specialty certificate do not show how often someone performs the procedure you want. Ask how frequently the treating person does it, what experience they have with your skin tone and concern, and how complications are handled. The FDA’s ',
              ext(
                'microneedling device guidance',
                'https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/microneedling-devices',
              ),
              ' tells patients to choose a trained provider and ask about training and experience. Ask the same questions before laser, injectable, or PRP treatment.',
            ],
          },
          {
            type: 'p',
            text: [
              'If you are comparing treatments, ask which option fits your diagnosis. Prepare with ',
              link('MOXI vs. BBL', '/treatments/laser/moxi-vs-bbl/'),
              ', ',
              link('Botox vs. Xeomin', '/treatments/injectables/botox-vs-xeomin/'),
              ', and ',
              link('PRP facial vs. microneedling', '/treatments/prp/prp-facial-vs-microneedling/'),
              '. The treating clinician decides what is appropriate for you.',
            ],
          },
        ],
      },
      {
        heading: 'Step 4: Use the consultation to assess fit',
        blocks: [
          {
            type: 'p',
            text: [
              'Bring a written list. The AAD advises patients to write questions down before a dermatology visit, along with medications, vitamins, and supplements. Useful consultation questions include:',
            ],
          },
          {
            type: 'ul',
            items: [
              ['Who will perform the procedure, and what is that person’s license?'],
              ['How often do you perform this procedure, including on skin like mine?'],
              ['Which product or device will be used, and is the proposed use FDA approved or off-label?'],
              ['What results are realistic for my concern, and what will not change?'],
              ['What are the risks, including pigment changes, infection, and scarring where those apply?'],
              ['What alternatives should I consider, including no procedure?'],
              ['What is the total cost, including follow-up visits?'],
              ['Who do I contact after hours if something goes wrong?'],
            ],
          },
          {
            type: 'p',
            text: [
              'The AAD’s ',
              ext(
                'botulinum toxin FAQs',
                'https://www.aad.org/public/cosmetic/wrinkles/botulinum-toxin-faqs',
              ),
              ' warn against buying botulinum toxin online or receiving injections in a non-medical setting. Ask where the product comes from and who is responsible for your care. Leave dosing and product choice to the qualified injector.',
            ],
          },
        ],
      },
      {
        heading: 'Checking credentials outside the United States',
        blocks: [
          {
            type: 'p',
            text: [
              'U.S. board names and state licenses do not transfer automatically to another country. In the United Kingdom, search the ',
              ext(
                'General Medical Council registers',
                'https://www.gmc-uk.org/registration-and-licensing/the-medical-register',
              ),
              ' for registration status and specialist information. In Dubai, use the Dubai Health Authority’s ',
              ext(
                'Sheryan portal and Dubai Medical Registry',
                'https://services.dha.gov.ae/sheryan/wps/portal/home',
              ),
              '. Elsewhere, use the official regulator for that country or region.',
            ],
          },
          {
            type: 'p',
            text: [
              'If you travel for treatment, ask who will provide follow-up after you return home, and how complications would be handled. Confirm the treating person’s registration where the procedure will occur.',
            ],
          },
        ],
      },
      {
        heading: 'Warning signs before booking',
        blocks: [
          {
            type: 'p',
            text: [
              'These signs are editorial guidance, not a legal finding. Pause and ask more questions if a clinic:',
            ],
          },
          {
            type: 'ul',
            items: [
              ['Will not identify the person who will perform the procedure'],
              ['Pressures you to buy a package during the consultation'],
              ['Guarantees a result'],
              ['Refuses to name the product or device'],
              ['Has no plan for complications or after-hours contact'],
            ],
          },
          {
            type: 'p',
            text: [
              'A careful clinic should explain risks, alternatives, and who is responsible for your care. If answers stay vague, verify credentials on your own before booking.',
            ],
          },
        ],
      },
      {
        heading: 'How to read reviews, photos, and directory listings',
        blocks: [
          {
            type: 'p',
            text: [
              'Reviews, before-and-after photos, and directory listings are starting points. Photos may be selected, and a review cannot confirm a license. Use them to prepare questions, then check the regulator.',
            ],
          },
          {
            type: 'p',
            text: [
              'The Glam Affair Luxury directory of ',
              link('cosmetic dermatologists and aesthetic doctors', '/doctors/'),
              ' and ',
              link('aesthetic treatment centers worldwide', '/treatment-centers/'),
              ' is not an endorsement. Paid placements can affect directory order and are not medical recommendations. Confirm licensure, the treating person, and availability with the practice. You can also browse ',
              link('aesthetic treatments', '/treatments/'),
              ', including ',
              link('laser facial treatments', '/treatments/laser/'),
              ', ',
              link('injectables and fillers', '/treatments/injectables/'),
              ', and ',
              link('PRP treatments', '/treatments/prp/'),
              ', then read ',
              link('our editorial standards', '/about/'),
              '.',
            ],
          },
          {
            type: 'note',
            text: [
              'Defer to your treating clinician for procedure decisions. This page is editorial guidance for checking credentials and preparing questions.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'How can I check if a cosmetic dermatologist is board certified?',
        answer: [
          'Search the American Board of Dermatology’s Dermatologist Search, or the certifying board the doctor names. The AAD also accepts the American Osteopathic Board of Dermatology or the Royal College of Physicians and Surgeons of Canada. Confirm the license with the state medical board.',
        ],
      },
      {
        question: 'What is the difference between a dermatologist and a cosmetic dermatologist?',
        answer: [
          'A dermatologist is a physician trained in skin disease. Cosmetic dermatology describes a focus of practice. Check the underlying license and dermatology certification rather than relying on the cosmetic title alone.',
        ],
      },
      {
        question: 'What does FAAD mean after a doctor’s name?',
        answer: [
          'The AAD says FAAD means Fellow of the American Academy of Dermatology and indicates that the dermatologist is board certified. If the letters are absent, verify certification directly with the certifying board.',
        ],
      },
      {
        question: 'Who will actually perform my treatment at a medspa?',
        answer: [
          'Ask for the name, role, and license of the person who will treat you. A physician may supervise while another licensed professional performs the procedure. Rules differ by location.',
        ],
      },
      {
        question: 'How do I check a doctor’s credentials in another country?',
        answer: [
          'Use the official regulator where the treatment will take place. In the UK, search the General Medical Council registers. In Dubai, use the Dubai Health Authority’s Dubai Medical Registry. Ask about follow-up care if you will return home afterward.',
        ],
      },
      {
        question: 'What questions should I ask at an aesthetic consultation?',
        answer: [
          'Ask who will treat you, how often they perform the procedure, which product or device will be used, whether the use is approved or off-label, the risks, alternatives, total cost, and who to contact if something goes wrong.',
        ],
      },
    ],
    sources: [
      {
        label: 'AAD — How to select a dermatologist',
        href: 'https://www.aad.org/public/fad/how-to-select-a-derm',
      },
      {
        label: 'American Board of Dermatology — Is My Dermatologist Board Certified?',
        href: 'https://www.abderm.org/public/is-my-dermatologist-board-certified',
      },
      {
        label: 'American Board of Dermatology — Dermatologist Search',
        href: 'https://www.abderm.org/public/dermatologist-search',
      },
      {
        label: 'American Board of Dermatology — What does it mean to be Board Certified?',
        href: 'https://www.abderm.org/public/what-does-it-mean-to-be-board-certified-by-the-abd',
      },
      {
        label: 'ABMS — Certification Matters',
        href: 'https://www.certificationmatters.org/',
      },
      {
        label: 'Federation of State Medical Boards — Contact a State Medical Board',
        href: 'https://fsmb.org/contact-a-state-medical-board',
      },
      {
        label: 'Texas Medical Board',
        href: 'https://www.tmb.texas.gov/',
      },
      {
        label: 'UK General Medical Council — registers',
        href: 'https://www.gmc-uk.org/registration-and-licensing/the-medical-register',
      },
      {
        label: 'Dubai Health Authority — Sheryan and Dubai Medical Registry',
        href: 'https://services.dha.gov.ae/sheryan/wps/portal/home',
      },
      {
        label: 'AAD — Botulinum toxin therapy: FAQs',
        href: 'https://www.aad.org/public/cosmetic/wrinkles/botulinum-toxin-faqs',
      },
      {
        label: 'FDA — Microneedling Devices',
        href: 'https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/microneedling-devices',
      },
    ],
  },
]

export function guideBySlug(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug)
}

export function guideHref(guide: Guide): string {
  return guide.path ?? `/guides/${guide.slug}/`
}
