import { ext, link, type Guide } from './guides'

const REVIEWED = 'December 30, 2026'
const UPDATED = 'December 30, 2026'

export const treatmentArticles: Guide[] = [
  {
    id: 'moxi-vs-bbl',
    slug: 'moxi-vs-bbl',
    path: '/treatments/laser/moxi-vs-bbl/',
    kicker: 'Laser and light',
    title: 'MOXI vs. BBL',
    h1: 'MOXI vs. BBL: How the two treatments differ',
    seoTitle: 'MOXI vs. BBL: Differences, Downtime, and Uses',
    seoDescription:
      'Compare MOXI laser and BBL BroadBand Light, including how each works, the concerns they address, downtime, risks, and questions for your clinician.',
    dek: 'A practical comparison of Sciton’s MOXI laser and BBL BroadBand Light, with manufacturer claims kept separate from medical guidance.',
    image: '/images/guide-recovery.jpg',
    imageAlt: 'A quiet treatment room prepared for a skin procedure',
    datePublished: '2026-12-30',
    dateModified: '2026-12-30',
    published: 'December 30, 2026',
    reviewed: REVIEWED,
    updated: UPDATED,
    affiliateDisclosure: false,
    related: [
      { href: '/treatments/laser/', label: 'Laser facial treatments' },
      { href: '/guides/how-to-choose-an-aesthetic-doctor/', label: 'How to choose an aesthetic doctor' },
      { href: '/guides/skincare-after-laser-treatment/', label: 'Skincare after laser treatment' },
    ],
    opening: [
      'MOXI is a non-ablative fractional laser that Sciton designed mainly to address early sun damage, uneven tone, and texture. BBL, or BroadBand Light, is a pulsed light treatment rather than a laser and is commonly used for concerns such as sun spots and visible redness. A dermatologist or other qualified clinician can recommend one, both, or neither after assessing your skin concern, skin tone, and medical history.',
    ],
    sections: [
      {
        heading: 'MOXI and BBL compared',
        blocks: [
          {
            type: 'p',
            text: [
              'The table is a reading aid. Manufacturer pages describe intended uses. Your clinician decides whether either option fits your skin. For the shorter treatment cards, see ',
              link('laser facial treatments', '/treatments/laser/'),
              '.',
            ],
          },
          {
            type: 'table',
            caption: 'MOXI vs. BBL',
            headers: ['Feature', 'MOXI', 'BBL'],
            rows: [
              [
                'Technology',
                'Non-ablative fractional laser, 1927 nm',
                'BroadBand Light, a pulsed light technology',
              ],
              [
                'Main target',
                'Water within skin cells',
                'Depends on selected light settings; used for pigment and vascular concerns',
              ],
              [
                'Concerns commonly addressed',
                'Early sun damage, uneven tone, texture, early signs of aging',
                'Freckles, age spots, redness-related concerns such as rosacea, other signs of sun exposure',
              ],
              [
                'Typical recovery',
                'Little downtime according to Sciton; redness and temporary rough texture can occur',
                'Little downtime according to Sciton; warmth, redness, swelling, or darkened spots can occur',
              ],
              [
                'Sessions',
                'Sciton recommends 2–4 for MOXI',
                'Individualized; Sciton describes BBL HEROic results in 1–2 treatments',
              ],
              [
                'Skin tone and melasma',
                'Requires individual assessment by the clinician',
                'Requires individual assessment by the clinician',
              ],
              [
                'Cost factors',
                'Area, provider, location, number of sessions',
                'Area, provider, location, number of sessions',
              ],
            ],
          },
        ],
      },
      {
        heading: 'How MOXI and BBL work',
        blocks: [
          { type: 'h3', text: 'MOXI: a 1927 nm non-ablative fractional laser' },
          {
            type: 'p',
            text: [
              ext('Sciton’s MOXI page', 'https://sciton.com/moxi/'),
              ' describes MOXI as a non-ablative 1927 nm fractionated laser that targets water within cells. Sciton says it addresses initial signs of sun damage and aging, and that a typical session takes about 8 to 10 minutes, excluding numbing time. Those are manufacturer statements. Ask which settings the clinic plans to use.',
            ],
          },
          {
            type: 'p',
            text: [
              'Sciton now also promotes ',
              ext('Super MOXI', 'https://sciton.com/treatment/super-moxi/'),
              ', a newer version Sciton says can treat larger areas. Ask whether the clinic will use MOXI or Super MOXI, and which settings apply to you.',
            ],
          },
          { type: 'h3', text: 'BBL: BroadBand Light' },
          {
            type: 'p',
            text: [
              'BBL stands for BroadBand Light. It is a form of intense pulsed light, not a laser. The current device listed on this site is BBL HEROic. ',
              ext('Sciton’s BBL HEROic overview', 'https://sciton.com/bbl-heroic/'),
              ' describes it as pulsed-light technology. The ',
              ext('BBL HEROic treatment page', 'https://sciton.com/treatment/bbl-heroic/'),
              ' lists freckles, age spots, and rosacea, and says the handpiece uses a chilled sapphire crystal. The clinician chooses the light settings.',
            ],
          },
        ],
      },
      {
        heading: 'Which concerns does each treatment address?',
        blocks: [
          { type: 'h3', text: 'Sun spots, uneven tone, and redness' },
          {
            type: 'p',
            text: [
              'Both treatments may be discussed for some pigmentation. Sciton lists uneven tone among MOXI’s uses and lists freckles and age spots among BBL HEROic’s uses. BBL is also used for redness-related concerns such as rosacea. The AAD’s page on ',
              ext(
                'how dermatologists treat sun-damaged skin',
                'https://www.aad.org/public/everyday-care/sun-protection/sun-damage-skin/wrinkles-sun-damage-can-be-treated',
              ),
              ' describes age spots and other signs of photoaging, and notes that dermatologists may use procedures, including laser resurfacing. Have a new, changing, or otherwise suspicious spot examined by a dermatologist before cosmetic treatment.',
            ],
          },
          { type: 'h3', text: 'Texture and fine lines' },
          {
            type: 'p',
            text: [
              'Sciton describes MOXI as a treatment for texture and early signs of aging. That description does not mean scars or wrinkles will be removed. Ask what change is realistic for your skin, and what will remain. Mayo Clinic’s ',
              ext(
                'laser resurfacing',
                'https://www.mayoclinic.org/tests-procedures/laser-resurfacing/about/pac-20385114',
              ),
              ' page notes that results vary and that new sun damage can reverse improvement. Daily sun protection still matters.',
            ],
          },
          { type: 'h3', text: 'Melasma' },
          {
            type: 'p',
            text: [
              'Melasma needs its own diagnosis. The AAD’s ',
              ext(
                'melasma diagnosis and treatment',
                'https://www.aad.org/public/diseases/a-z/melasma-treatment',
              ),
              ' page says a dermatologist can tell whether uneven color is melasma or another condition. Treatment often combines sun protection with medication, and sometimes a procedure. The AAD says a few studies found that adding laser or light treatment can improve results for patients already using medication and sun protection. The AAD’s ',
              ext('melasma self-care', 'https://www.aad.org/public/diseases/a-z/melasma-self-care'),
              ' page emphasizes daily sun protection, including tinted sunscreen with iron oxide.',
            ],
          },
          {
            type: 'p',
            text: [
              'Sciton’s Super MOXI page mentions visible pigmentation, including melasma-prone skin. That is a manufacturer statement. This guide does not declare MOXI or BBL better for melasma. See a dermatologist for diagnosis and a plan.',
            ],
          },
        ],
      },
      {
        heading: 'Skin tone, tanning, and other suitability factors',
        blocks: [
          {
            type: 'p',
            text: [
              'Sciton markets MOXI and Super MOXI for all skin types, including melanin-rich skin. Attribute that claim to Sciton, then ask for an individual assessment. Mayo Clinic notes that laser resurfacing can make treated skin darker or lighter, with a higher risk of long-term color change in brown or Black skin. Recent tanning can also affect suitability.',
            ],
          },
          {
            type: 'p',
            text: [
              'Tell the clinician about pregnancy, breastfeeding, medications, active infections, cold-sore history, and recent tanning. Mayo Clinic lists pregnancy, breastfeeding, and a very tan complexion among situations in which laser resurfacing may be cautioned against. The treating clinician decides whether either treatment is appropriate.',
            ],
          },
        ],
      },
      {
        heading: 'What treatment and recovery are like',
        blocks: [
          { type: 'h3', text: 'During the appointment' },
          {
            type: 'p',
            text: [
              'Warmth or discomfort can occur with either treatment. Sciton says MOXI may need anesthetic cream for more intense treatments, and that Super MOXI may use numbing and cooling. Sciton says BBL HEROic uses cooling and that warmth may continue afterward. Comfort varies. Do not assume either treatment is painless.',
            ],
          },
          { type: 'h3', text: 'Downtime and aftercare' },
          {
            type: 'p',
            text: [
              'Sciton describes little to no downtime for MOXI. Its Super MOXI page says skin may look red the next day, and that small treated spots typically slough off between days 3 and 5. Sciton says BBL HEROic has little to no downtime, that skin may feel like a sunburn, and that pigmented areas may darken during healing. Follow the clinician who treated you. For recovery notes, read ',
              link('skincare after laser treatment', '/guides/skincare-after-laser-treatment/'),
              '.',
            ],
          },
          {
            type: 'p',
            text: [
              'Mayo Clinic lists infection, scarring, a burning sensation, and skin that becomes darker or lighter among laser resurfacing risks. Ask about burns, infection, scarring, and pigment changes for the device and settings. Neither treatment is risk-free or suitable for everyone.',
            ],
          },
          { type: 'h3', text: 'Number of sessions' },
          {
            type: 'p',
            text: [
              'Sciton recommends 2 to 4 MOXI treatments. Its Super MOXI page says 2 to 4 treatments spaced 4 to 6 weeks apart are typically recommended. Sciton says BBL HEROic results are often visible in 1 to 2 treatments, while the plan is personalized. Your clinician sets the number of sessions.',
            ],
          },
        ],
      },
      {
        heading: 'Can MOXI and BBL be combined?',
        blocks: [
          {
            type: 'p',
            text: [
              'Sciton describes combining MOXI with BBL HEROic. Whether to combine them, and in what order, belongs to the treating clinician after reviewing your skin, tone, and recovery plans.',
            ],
          },
        ],
      },
      {
        heading: 'What affects the cost?',
        blocks: [
          {
            type: 'p',
            text: [
              'Cost depends on the area, city, provider, device, number of sessions, and whether treatments are combined. This page does not publish price ranges. Ask for an itemized quote. Confirm that the clinic offers the treatment. Paid directory placements can affect order and are not medical recommendations.',
            ],
          },
          {
            type: 'p',
            text: [
              'You can browse ',
              link('treatment centers offering MOXI', '/treatment-centers/?treatment=moxi'),
              ' and ',
              link('treatment centers offering BBL HEROic', '/treatment-centers/?treatment=bbl-heroic'),
              ', then confirm availability with the practice. To check who will treat you, read ',
              link('how to choose an aesthetic doctor', '/guides/how-to-choose-an-aesthetic-doctor/'),
              ' and the directory of ',
              link('dermatologists and specialists', '/doctors/'),
              '. ',
              link('PRP treatments', '/treatments/prp/'),
              ' may also come up in a consultation.',
            ],
          },
        ],
      },
      {
        heading: 'Questions to ask before booking',
        blocks: [
          {
            type: 'ul',
            items: [
              ['Will you use MOXI, Super MOXI, BBL HEROic, or another device?'],
              ['What experience do you have treating my skin tone and concern?'],
              ['Is melasma, rosacea, or another diagnosis part of this plan?'],
              ['What downtime and aftercare should I expect?'],
              ['What are the risks, including burns, infection, scarring, and pigment change?'],
              ['What alternatives should I consider, including no treatment?'],
              ['What is the total cost for the planned sessions?'],
            ],
          },
          {
            type: 'note',
            text: [
              'Defer to your treating clinician. This comparison is editorial guidance.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Is BBL a laser?',
        answer: [
          'No. BBL, or BroadBand Light, is a pulsed light treatment. MOXI is a non-ablative fractional laser. Ask the clinic which device it will use.',
        ],
      },
      {
        question: 'Which is better for sun spots, MOXI or BBL?',
        answer: [
          'Neither is automatically better. A clinician should examine the spots, including any that look suspicious, and choose a plan for your skin.',
        ],
      },
      {
        question: 'Is MOXI or BBL better for melasma?',
        answer: [
          'This guide does not name a winner. Melasma needs a diagnosis. The AAD describes sun protection and medication as the usual foundation. See a dermatologist.',
        ],
      },
      {
        question: 'Can MOXI and BBL be done in the same appointment?',
        answer: [
          'Sciton describes combining BBL HEROic with MOXI. Whether that is appropriate for you, and in what sequence, belongs to the treating clinician.',
        ],
      },
      {
        question: 'Which has more downtime, MOXI or BBL?',
        answer: [
          'Sciton describes little downtime for both. Super MOXI’s page describes redness and small spots that typically slough off between days 3 and 5. BBL can cause warmth, redness, swelling, or darkened pigment. Follow your clinician.',
        ],
      },
      {
        question: 'Can people with darker skin tones have MOXI or BBL?',
        answer: [
          'Sciton markets MOXI and Super MOXI for all skin types. That is a manufacturer claim. Mayo Clinic notes a higher risk of long-term color change in brown or Black skin. Ask for an individual assessment.',
        ],
      },
    ],
    sources: [
      { label: 'Sciton — MOXI Laser', href: 'https://sciton.com/moxi/' },
      { label: 'Sciton — Super MOXI', href: 'https://sciton.com/treatment/super-moxi/' },
      { label: 'Sciton — BBL HEROic Treatment', href: 'https://sciton.com/treatment/bbl-heroic/' },
      { label: 'Sciton — BBL HEROic overview', href: 'https://sciton.com/bbl-heroic/' },
      {
        label: 'AAD — Melasma: Diagnosis and treatment',
        href: 'https://www.aad.org/public/diseases/a-z/melasma-treatment',
      },
      {
        label: 'AAD — Melasma: Self-care',
        href: 'https://www.aad.org/public/diseases/a-z/melasma-self-care',
      },
      {
        label: 'AAD — How dermatologists treat sun-damaged skin',
        href: 'https://www.aad.org/public/everyday-care/sun-protection/sun-damage-skin/wrinkles-sun-damage-can-be-treated',
      },
      {
        label: 'Mayo Clinic — Laser resurfacing',
        href: 'https://www.mayoclinic.org/tests-procedures/laser-resurfacing/about/pac-20385114',
      },
    ],
  },
  {
    id: 'prp-facial-vs-microneedling',
    slug: 'prp-facial-vs-microneedling',
    path: '/treatments/prp/prp-facial-vs-microneedling/',
    kicker: 'PRP and microneedling',
    title: 'PRP facial vs. microneedling',
    h1: 'PRP facial vs. microneedling',
    seoTitle: 'PRP Facial vs. Microneedling: Key Differences',
    seoDescription:
      'Compare injected PRP, microneedling, and microneedling with PRP, including recovery and risks, and see how platelet-rich fibrin (PRF) differs.',
    dek: 'How injected PRP, microneedling, and microneedling with PRP differ, plus a short note on PRF.',
    image: '/images/treatment-room.jpg',
    imageAlt: 'A treatment room used for in-clinic skin procedures',
    datePublished: '2026-12-30',
    dateModified: '2026-12-30',
    published: 'December 30, 2026',
    reviewed: REVIEWED,
    updated: UPDATED,
    affiliateDisclosure: false,
    related: [
      { href: '/treatments/prp/', label: 'PRP treatments' },
      { href: '/guides/how-to-choose-an-aesthetic-doctor/', label: 'How to choose an aesthetic doctor' },
      { href: '/guides/skincare-after-laser-treatment/', label: 'Skincare after laser treatment' },
    ],
    opening: [
      'Microneedling uses many small needles to create tiny punctures in the skin, while a PRP treatment uses platelet-rich plasma prepared from your own blood. Clinics use “PRP facial” for different procedures: PRP may be injected, or it may be applied during microneedling, also nicknamed a vampire facial. Ask the clinic exactly which procedure it offers, and discuss benefits and risks with a qualified clinician before booking.',
    ],
    sections: [
      {
        heading: 'What each procedure involves',
        blocks: [
          {
            type: 'p',
            text: [
              'Clinic names overlap. Ask whether the visit is microneedling alone, injected PRP, or microneedling with PRP applied to the skin. Hair restoration is a separate use of PRP and is covered on the ',
              link('PRP treatments', '/treatments/prp/'),
              ' page.',
            ],
          },
          { type: 'h3', text: 'Microneedling alone' },
          {
            type: 'p',
            text: [
              'The FDA describes ',
              ext(
                'microneedling devices',
                'https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/microneedling-devices',
              ),
              ' as instruments with many small needles that are repeatedly inserted into the skin. Professional devices may be manual or motorized. Home rollers are a different product. The FDA says to choose a trained provider and ask whether a new needle cartridge is used for each patient and each session.',
            ],
          },
          { type: 'h3', text: 'Injected PRP' },
          {
            type: 'p',
            text: [
              'Cleveland Clinic describes a ',
              ext(
                'PRP injection',
                'https://my.clevelandclinic.org/health/treatments/platelet-rich-plasma-prp-injection',
              ),
              ' as a process that starts with a blood draw. The sample is spun to concentrate platelets in plasma, and the prepared PRP is injected. Using your own blood does not make the procedure risk-free. Sterile handling and a qualified injector still matter.',
            ],
          },
          { type: 'h3', text: 'Microneedling with PRP' },
          {
            type: 'p',
            text: [
              'Some clinics needle the skin and apply PRP during or after that step. That is different from injecting PRP. The nickname “vampire facial” usually refers to this combination, but clinics do not all use it the same way. Ask whether anything is injected.',
            ],
          },
          { type: 'h3', text: 'How RF microneedling differs' },
          {
            type: 'p',
            text: [
              'Radiofrequency microneedling uses needles to deliver RF energy and heat tissue. It is not the same procedure as standard microneedling. On October 15, 2025, the FDA issued a ',
              ext(
                'safety communication on RF microneedling',
                'https://www.fda.gov/medical-devices/safety-communications/potential-risks-certain-uses-radiofrequency-rf-microneedling-fda-safety-communication',
              ),
              ' about reports of serious complications, including burns, scarring, fat loss, disfigurement, and nerve damage. If a clinic offers RF microneedling, ask which device will be used and discuss those risks with a licensed clinician.',
            ],
          },
        ],
      },
      {
        heading: 'PRP facial and microneedling compared',
        blocks: [
          {
            type: 'table',
            caption: 'Facial microneedling and PRP',
            headers: ['Feature', 'Microneedling alone', 'Microneedling with PRP', 'Injected PRP'],
            rows: [
              [
                'What happens',
                'Needling device creates small punctures',
                'Needling combined with PRP applied to the skin',
                'Prepared PRP is injected into selected areas',
              ],
              ['Blood draw', 'No', 'Yes', 'Yes'],
              [
                'Common recovery effects',
                'Redness, dryness, tightness, peeling',
                'Microneedling effects; depends on protocol',
                'Swelling, bruising, or tenderness at injection sites',
              ],
              [
                'Sessions',
                'More than one may be needed',
                'Set by the treating clinician',
                'Set by the treating clinician',
              ],
              [
                'Safety points',
                'Trained provider; new cartridge for each treatment',
                'Same as microneedling, plus sterile blood handling and FDA limitation on combination use',
                'Qualified injector and sterile blood handling',
              ],
              [
                'Cost factors',
                'Area and number of sessions',
                'Added blood preparation and number of sessions',
                'Areas treated and number of sessions',
              ],
            ],
          },
        ],
      },
      {
        heading: 'Which skin concerns are they used for?',
        blocks: [
          {
            type: 'p',
            text: [
              'The FDA has authorized specific microneedling devices to improve the appearance of facial acne scars, facial wrinkles, and abdominal scars in patients aged 22 or older. Risks of other uses are not known. Cleveland Clinic’s ',
              ext('microneedling', 'https://my.clevelandclinic.org/health/treatments/23113-microneedling'),
              ' page lists concerns such as acne scars, fine lines, and uneven tone. Results are not guaranteed.',
            ],
          },
          {
            type: 'p',
            text: [
              'Evidence for facial PRP is variable. This page does not promise a result or say that adding PRP is better than microneedling alone. Ask what outcome is realistic. Under-eye treatment is a separate decision for a qualified clinician who can examine the area.',
            ],
          },
        ],
      },
      {
        heading: 'Downtime, aftercare, and number of sessions',
        blocks: [
          {
            type: 'p',
            text: [
              'After microneedling, redness, tightness, dryness, swelling, or peeling can occur. Cleveland Clinic says redness and swelling may last up to five days. Injected PRP can cause swelling, bruising, or tenderness. Recovery depends on the procedure and your skin.',
            ],
          },
          {
            type: 'p',
            text: [
              'The FDA says more than one microneedling procedure may be needed. The treating clinician sets the number of sessions. Follow that clinician’s written aftercare. For general recovery notes, read ',
              link(
                'skincare after laser, peel, or microneedling',
                '/guides/skincare-after-laser-treatment/',
              ),
              '. Do not apply retail serums during microneedling or onto broken skin unless the treating clinician directs a specific product.',
            ],
          },
        ],
      },
      {
        heading: 'Risks and who may need to avoid or postpone treatment',
        blocks: [
          {
            type: 'p',
            text: [
              'Possible risks include infection, pigment changes, bleeding, bruising, and cold-sore reactivation. The FDA lists common microneedling effects such as redness, peeling, bruising, and bleeding, and less common risks such as pigment changes and infection. Cleveland Clinic also lists scarring.',
            ],
          },
          {
            type: 'p',
            text: [
              'The FDA says microneedling may not be suitable with a bleeding disorder, anticoagulant therapy, an active skin infection or cold-sore outbreak, recent isotretinoin, pregnancy or breastfeeding, or darker skin where pigment change is a concern. Tell the clinician about your history and medicines. Do not stop a blood thinner or any prescribed medicine on your own. That decision belongs to the prescribing clinician.',
            ],
          },
          {
            type: 'p',
            text: [
              'Ask whether a new needle cartridge is used for every patient and every session. The FDA says reusing a cartridge is unsafe.',
            ],
          },
          { type: 'h3', text: 'Regulatory status' },
          {
            type: 'p',
            text: [
              'The FDA states that microneedling devices are not approved to deliver cosmetics, topical medications, drugs, or blood products such as PRP into the skin. Ask the clinician to explain the proposed procedure, the expected benefit, and the risks.',
            ],
          },
        ],
      },
      {
        heading: 'PRP vs. PRF',
        blocks: [
          {
            type: 'p',
            text: [
              'PRF means platelet-rich fibrin. A 2021 narrative review in ',
              ext(
                'Periodontal Regeneration and Facial Rejuvenation',
                'https://pmc.ncbi.nlm.nih.gov/articles/PMC8070566/',
              ),
              ' discusses PRP, PRF, and a related concentrate in periodontal care and facial rejuvenation. The notes below stay with preparation differences.',
            ],
          },
          {
            type: 'table',
            caption: 'PRP vs. PRF',
            headers: ['Feature', 'PRP (platelet-rich plasma)', 'PRF (platelet-rich fibrin)'],
            rows: [
              ['Source', 'Patient’s own blood', 'Patient’s own blood'],
              [
                'Preparation',
                'Centrifuged blood; anticoagulant commonly used',
                'Centrifuged blood, typically without anticoagulant',
              ],
              [
                'Form',
                'Concentrated platelets in plasma',
                'Platelets and other blood components within a fibrin matrix',
              ],
              [
                'Use',
                'Injected or combined with microneedling',
                'Used in various forms, including injectable preparations',
              ],
              [
                'Choice',
                'Discuss expected benefits, risks, and cost with the clinician',
                'Discuss expected benefits, risks, and cost with the clinician',
              ],
            ],
          },
          { type: 'h3', text: 'How PRP and PRF are prepared' },
          {
            type: 'p',
            text: [
              'Both preparations come from the patient’s own blood and are separated by centrifugation. The cited review says PRF preparation does not require added anticoagulant or other outside material, and that PRF forms a fibrin matrix. Many PRP protocols use an anticoagulant so the blood can be processed, though protocols vary by clinic. Ask which method the clinic uses and whether the preparation will be injected or applied after needling.',
            ],
          },
          { type: 'h3', text: 'Is PRF better than PRP?' },
          {
            type: 'p',
            text: [
              'This guide does not claim that PRF is better than PRP, or the reverse. Preparation methods and evidence vary, and the cited review covers periodontal and facial uses. Ask why one preparation is recommended, what the alternatives are, and what risks apply. Under-eye use of PRF is a decision for a qualified clinician after an examination.',
            ],
          },
        ],
      },
      {
        heading: 'Cost factors and consultation questions',
        blocks: [
          {
            type: 'p',
            text: [
              'Cost depends on the procedure, area, sessions, and whether blood is prepared. Ask for an itemized quote. Exosomes are a separate question. The FDA’s ',
              ext(
                'consumer alert on regenerative medicine products',
                'https://www.fda.gov/vaccines-blood-biologics/consumers-biologics/consumer-alert-regenerative-medicine-products-including-stem-cells-and-exosomes',
              ),
              ' says there are currently no FDA-approved exosome products. Ask what is being used and whether it is approved for that use.',
            ],
          },
          {
            type: 'ul',
            items: [
              ['Is this microneedling alone, injected PRP, microneedling with PRP, or PRF?'],
              ['Will a new needle cartridge be used for this session?'],
              ['Who will perform the procedure, and what training do they have?'],
              ['What downtime and aftercare should I expect?'],
              ['What are the risks for my skin, including pigment changes and infection?'],
              ['What is the total cost for the planned sessions?'],
            ],
          },
          {
            type: 'p',
            text: [
              'You can browse ',
              link(
                'treatment centers offering PRP microneedling',
                '/treatment-centers/?treatment=prp-microneedling',
              ),
              ' and confirm the exact procedure with the practice. Paid directory placements can affect order and are not medical recommendations. For credential checks, read ',
              link('how to choose an aesthetic doctor', '/guides/how-to-choose-an-aesthetic-doctor/'),
              ' and see ',
              link('dermatologists and specialists', '/doctors/'),
              '. Related options include ',
              link('laser facial treatments', '/treatments/laser/'),
              ' and ',
              link('all aesthetic treatments', '/treatments/'),
              '.',
            ],
          },
          {
            type: 'note',
            text: [
              'Defer to your treating clinician. PRP is not risk-free simply because it comes from your own blood.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Is a PRP facial the same as microneedling?',
        answer: [
          'Not always. Microneedling uses needles to puncture the skin. A PRP facial may mean injected PRP, or microneedling with PRP applied to the skin. Ask the clinic which procedure it means.',
        ],
      },
      {
        question: 'Is microneedling with PRP better than microneedling alone?',
        answer: [
          'This page does not say that it is. The FDA has not approved microneedling devices to deliver blood products such as PRP into the skin. Ask the clinician to explain expected benefits and risks for your skin.',
        ],
      },
      {
        question: 'What is a vampire facial?',
        answer: [
          'The nickname usually refers to microneedling combined with PRP. Clinics do not all use the term the same way, so ask for the exact steps.',
        ],
      },
      {
        question: 'How long is recovery after PRP or microneedling?',
        answer: [
          'Redness, swelling, dryness, or bruising can occur. Cleveland Clinic says microneedling redness and swelling may last up to five days. Injected PRP can leave tenderness or bruising at injection sites. Follow your clinician’s aftercare.',
        ],
      },
      {
        question: 'What is the difference between PRP and PRF?',
        answer: [
          'Both come from your blood. PRF is typically prepared without added anticoagulant and forms a fibrin matrix. PRP preparation commonly uses an anticoagulant, though protocols vary. Ask why a clinic recommends one.',
        ],
      },
      {
        question: 'Is PRP or PRF better for under-eye concerns?',
        answer: [
          'This guide does not rank them for the under-eye area. Ask a qualified clinician to examine the area and explain benefits, risks, and alternatives.',
        ],
      },
    ],
    sources: [
      {
        label: 'FDA — Microneedling Devices',
        href: 'https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/microneedling-devices',
      },
      {
        label: 'FDA — Safety communication on RF microneedling',
        href: 'https://www.fda.gov/medical-devices/safety-communications/potential-risks-certain-uses-radiofrequency-rf-microneedling-fda-safety-communication',
      },
      {
        label: 'Cleveland Clinic — Platelet-Rich Plasma (PRP Injection)',
        href: 'https://my.clevelandclinic.org/health/treatments/platelet-rich-plasma-prp-injection',
      },
      {
        label: 'Cleveland Clinic — Microneedling',
        href: 'https://my.clevelandclinic.org/health/treatments/23113-microneedling',
      },
      {
        label: 'NIH PubMed Central — Use of PRP, PRF and CGF in Periodontal Regeneration and Facial Rejuvenation',
        href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8070566/',
      },
      {
        label: 'FDA — Consumer alert on regenerative medicine products',
        href: 'https://www.fda.gov/vaccines-blood-biologics/consumers-biologics/consumer-alert-regenerative-medicine-products-including-stem-cells-and-exosomes',
      },
    ],
  },
  {
    id: 'botox-vs-xeomin',
    slug: 'botox-vs-xeomin',
    path: '/treatments/injectables/botox-vs-xeomin/',
    kicker: 'Injectables',
    title: 'Botox vs. Xeomin',
    h1: 'Botox vs. Xeomin',
    seoTitle: 'Botox vs. Xeomin: Differences, Uses, and Safety',
    seoDescription:
      'Compare Botox Cosmetic and Xeomin using their prescribing information, including ingredients, approved facial uses, duration, and safety warnings.',
    dek: 'A label-based comparison of Botox Cosmetic and Xeomin. Units are product-specific and are not interchangeable.',
    image: '/images/atelier.jpg',
    imageAlt: 'A refined interior associated with aesthetic consultation',
    datePublished: '2026-12-30',
    dateModified: '2026-12-30',
    published: 'December 30, 2026',
    reviewed: REVIEWED,
    updated: UPDATED,
    affiliateDisclosure: false,
    related: [
      { href: '/treatments/injectables/', label: 'Injectables and fillers' },
      { href: '/guides/how-to-choose-an-aesthetic-doctor/', label: 'How to choose an aesthetic doctor' },
      { href: '/doctors/', label: 'Dermatologists and specialists' },
    ],
    opening: [
      'Botox Cosmetic and Xeomin are prescription botulinum toxin type A injections that temporarily improve the appearance of certain facial lines caused by muscle movement. They differ in formulation, but their units are product-specific and are not interchangeable. A qualified injector should choose the product and dose after reviewing your goals and medical history.',
    ],
    sections: [
      {
        heading: 'Botox Cosmetic and Xeomin at a glance',
        blocks: [
          {
            type: 'p',
            text: [
              'This comparison uses the U.S. prescribing information for Botox Cosmetic, not the separate Botox label for therapeutic uses. DailyMed listed the Botox Cosmetic label as updated October 18, 2024, with a medication guide revised October 2024. DailyMed listed the Xeomin label as updated July 10, 2026, with recent major changes dated June 2026. Approvals can differ outside the United States. Brand names are used for identification. Botox Cosmetic and Xeomin are trademarks of their respective owners, and The Glam Affair Luxury is not affiliated with the manufacturers.',
            ],
          },
          {
            type: 'table',
            caption: 'Botox Cosmetic vs. Xeomin',
            headers: ['Feature', 'Botox Cosmetic', 'Xeomin'],
            rows: [
              ['Active ingredient', 'OnabotulinumtoxinA', 'IncobotulinumtoxinA'],
              [
                'Formulation',
                'Neurotoxin complex with accessory proteins',
                'Neurotoxin without accessory proteins',
              ],
              [
                'Approved cosmetic areas in adults (U.S.)',
                'Glabellar lines, forehead lines, crow’s feet, platysma bands',
                'Glabellar lines, forehead lines, crow’s feet',
              ],
              [
                'Onset described in label',
                'Glabellar lines: begins in 1–2 days, increasing during the first week',
                'Median onset within 2–7 days',
              ],
              [
                'Duration described in label',
                'Glabellar lines: approximately 3–4 months',
                'Typically up to 12–16 weeks; varies',
              ],
              [
                'Units',
                'Product-specific; not interchangeable',
                'Product-specific; not interchangeable',
              ],
              [
                'Boxed warning',
                'Distant spread of toxin effect',
                'Distant spread of toxin effect',
              ],
              [
                'Cost comparison',
                'Compare total cost of the planned treatment',
                'Compare total cost of the planned treatment',
              ],
            ],
          },
          {
            type: 'p',
            text: ['Botox and Xeomin units are not interchangeable.'],
          },
        ],
      },
      {
        heading: 'How both treatments work',
        blocks: [
          {
            type: 'p',
            text: [
              'Both products are acetylcholine release inhibitors and neuromuscular blocking agents. They temporarily reduce the activity of treated muscles by blocking acetylcholine release. The AAD’s ',
              ext(
                'botulinum toxin overview',
                'https://www.aad.org/public/cosmetic/wrinkles/botulinum-toxin-overview',
              ),
              ' describes the treatment as a way to diminish certain lines caused by muscle movement. The effect is temporary. A qualified injector chooses the product and plan.',
            ],
          },
        ],
      },
      {
        heading: 'Ingredients: what is different?',
        blocks: [
          {
            type: 'p',
            text: [
              'The ',
              ext(
                'Botox Cosmetic prescribing information',
                'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=485d9b71-6881-42c5-a620-a4360c7192ab',
              ),
              ' describes onabotulinumtoxinA as a complex of the neurotoxin and accessory proteins, with human albumin and sodium chloride. The ',
              ext(
                'Xeomin prescribing information',
                'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ccdc3aae-6e2d-4cd0-a51c-8375bfee9458',
              ),
              ' describes incobotulinumtoxinA as the active neurotoxin without accessory proteins, with human albumin and sucrose.',
            ],
          },
          {
            type: 'p',
            text: [
              'Those formulation differences are facts from the labels. They do not show that Xeomin prevents resistance, or that one product is safer for every person. Ask the injector about antibody questions.',
            ],
          },
        ],
      },
      {
        heading: 'FDA-approved cosmetic uses',
        blocks: [
          { type: 'h3', text: 'Uses shared by both' },
          {
            type: 'p',
            text: [
              'In the United States, both labels include temporary improvement in the appearance of moderate to severe glabellar lines, forehead lines, and crow’s feet in adults. Xeomin’s forehead and crow’s-feet approvals are on the current U.S. label.',
            ],
          },
          { type: 'h3', text: 'Differences in approved uses' },
          {
            type: 'p',
            text: [
              'Botox Cosmetic is also approved for moderate to severe platysma bands in adults. Xeomin’s label includes additional medical uses. Those medical uses are outside this cosmetic comparison.',
            ],
          },
          { type: 'h3', text: 'Off-label uses' },
          {
            type: 'p',
            text: [
              'Masseter treatment is a common search. Neither current U.S. cosmetic indication list reviewed here includes it. If a proposed use is not on that product’s label, it is off-label. Ask the clinician.',
            ],
          },
        ],
      },
      {
        heading: 'Why Botox and Xeomin units are not interchangeable',
        blocks: [
          {
            type: 'p',
            text: [
              'The Botox Cosmetic label says potency units of Botox Cosmetic cannot be compared to or converted into units of any other botulinum toxin preparation. The Xeomin label says units of biological activity of Xeomin cannot be compared to or converted into units of any other botulinum toxin product assessed with another assay. Xeomin cartons also warn that dosing units of botulinum toxins are not interchangeable between commercial products.',
            ],
          },
          {
            type: 'p',
            text: [
              'Botox and Xeomin units are not interchangeable. A number of units of one product is not the same dose as the same number of units of the other. This page does not give doses, conversion ratios, or a unit chart. The injector determines the product and the amount after reviewing your goals and history.',
            ],
          },
        ],
      },
      {
        heading: 'Onset and how long results last',
        blocks: [
          {
            type: 'p',
            text: [
              'For glabellar lines, the Botox Cosmetic label says chemical denervation typically begins one to two days after injection and increases during the first week. The duration of effect for glabellar lines is approximately 3 to 4 months. The Xeomin label says the median onset of treatment effect occurs within two to seven days, and that the typical duration is up to 12 to 16 weeks, with variation among patients.',
            ],
          },
          {
            type: 'p',
            text: [
              'Those statements are worded differently and are not proof that one product lasts longer. The AAD says improvements last about 3 to 4 months, and sometimes longer. Ask the injector what to expect.',
            ],
          },
        ],
      },
      {
        heading: 'Switching between Botox and Xeomin',
        blocks: [
          {
            type: 'p',
            text: [
              'Tell the injector which product was used, when, and how you responded. Timing and product choice are clinical decisions. Because units are not interchangeable, a previous unit count does not transfer to the other product.',
            ],
          },
        ],
      },
      {
        heading: 'Side effects and safety warnings',
        blocks: [
          {
            type: 'p',
            text: [
              'Both labels carry a boxed warning about distant spread of toxin effect. Symptoms can include trouble swallowing and breathing, and the labels say these difficulties can be life threatening. Seek immediate medical attention if you have trouble breathing, swallowing, or speaking after treatment. The AAD’s ',
              ext(
                'botulinum toxin FAQs',
                'https://www.aad.org/public/cosmetic/wrinkles/botulinum-toxin-faqs',
              ),
              ' also list problems breathing, swallowing, or speaking as signs that need attention.',
            ],
          },
          {
            type: 'p',
            text: [
              'Both products are contraindicated with hypersensitivity to any botulinum toxin or a formulation component, and with infection at the proposed injection site. Discuss pregnancy, breastfeeding, neuromuscular disorders, and medications with the clinician. Local effects can include pain, swelling, redness, or bruising. A nearby muscle can sometimes weaken.',
            ],
          },
          {
            type: 'p',
            text: [
              'The AAD warns that buying botulinum toxin online, or receiving injections in a non-medical setting, can be dangerous. This page does not link to any seller of botulinum toxin. Follow the treating clinician.',
            ],
          },
        ],
      },
      {
        heading: 'Comparing costs',
        blocks: [
          {
            type: 'p',
            text: [
              'Clinics may charge per unit or per area. Because units differ, a lower price per unit does not by itself mean a lower total cost. Ask for the total price. The AAD notes that cosmetic treatment is generally not covered by insurance.',
            ],
          },
          {
            type: 'p',
            text: [
              'You can browse ',
              link(
                'treatment centers listing Botox Cosmetic',
                '/treatment-centers/?treatment=botox',
              ),
              ' and ',
              link('treatment centers listing Xeomin', '/treatment-centers/?treatment=xeomin'),
              ', then confirm which product the practice uses. Paid directory placements can affect order and are not medical recommendations. For help checking credentials, read ',
              link('how to choose an aesthetic doctor', '/guides/how-to-choose-an-aesthetic-doctor/'),
              ' and see ',
              link('dermatologists and specialists', '/doctors/'),
              '. Related reading includes ',
              link('injectables and fillers', '/treatments/injectables/'),
              ', ',
              link('all aesthetic treatments', '/treatments/'),
              ', and ',
              link('laser facial treatments', '/treatments/laser/'),
              '.',
            ],
          },
          {
            type: 'note',
            text: [
              'Defer to your treating clinician. This page does not recommend a product, a dose, or a switch.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Is Xeomin the same as Botox?',
        answer: [
          'No. Both are prescription botulinum toxin type A products, but Botox Cosmetic is onabotulinumtoxinA with accessory proteins, and Xeomin is incobotulinumtoxinA without accessory proteins. Their units are not interchangeable.',
        ],
      },
      {
        question: 'Are Botox and Xeomin units interchangeable?',
        answer: [
          'No. Each label says its units cannot be compared to or converted into units of other botulinum toxin products. Botox and Xeomin units are not interchangeable.',
        ],
      },
      {
        question: 'Does Xeomin last longer than Botox?',
        answer: [
          'The labels use different wording. Botox Cosmetic describes glabellar-line results lasting approximately 3 to 4 months. Xeomin describes a typical duration of up to 12 to 16 weeks, varying by patient. Those statements are not proof that one lasts longer.',
        ],
      },
      {
        question: 'Is Xeomin safer than Botox?',
        answer: [
          'This page does not say that. Both labels carry a boxed warning about distant spread of toxin effect. Safety depends on the person, the product, and the injector. Discuss risks with the treating clinician.',
        ],
      },
      {
        question: 'Can I switch from Botox to Xeomin?',
        answer: [
          'A clinician can discuss a switch. Tell the injector which product you had, when, and how you responded. Do not convert a previous unit count from one product to the other.',
        ],
      },
      {
        question: 'Is Xeomin FDA approved for forehead lines and crow’s feet?',
        answer: [
          'The current U.S. Xeomin label includes temporary improvement in the appearance of moderate to severe forehead lines and lateral canthal lines, as well as glabellar lines, in adults. Approvals can differ outside the United States.',
        ],
      },
    ],
    sources: [
      {
        label: 'DailyMed — BOTOX Cosmetic prescribing information',
        href: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=485d9b71-6881-42c5-a620-a4360c7192ab',
      },
      {
        label: 'DailyMed — XEOMIN prescribing information',
        href: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ccdc3aae-6e2d-4cd0-a51c-8375bfee9458',
      },
      {
        label: 'AAD — Botulinum toxin therapy: Overview',
        href: 'https://www.aad.org/public/cosmetic/wrinkles/botulinum-toxin-overview',
      },
      {
        label: 'AAD — Botulinum toxin therapy: FAQs',
        href: 'https://www.aad.org/public/cosmetic/wrinkles/botulinum-toxin-faqs',
      },
    ],
  },
]

export function treatmentArticleBySlug(slug: string): Guide | undefined {
  return treatmentArticles.find((article) => article.slug === slug)
}

export function treatmentArticleByPath(path: string): Guide | undefined {
  return treatmentArticles.find((article) => article.path === path)
}
