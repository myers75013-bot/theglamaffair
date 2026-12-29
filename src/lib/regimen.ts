import { getItem, type CatalogItem, type Concern, type SkinType } from '../data/affiliates'

export type RoutineLength = 'essential' | 'complete'

export interface QuizAnswers {
  skinType: SkinType
  concern: Concern
  routine: RoutineLength
}

export interface RegimenStep {
  order: number
  name: string
  instruction: string
  product: CatalogItem
  why: string
}

export interface RegimenPlan {
  title: string
  summary: string
  notes: string[]
  am: RegimenStep[]
  pm: RegimenStep[]
}

const skinLabel: Record<SkinType, string> = {
  dry: 'dry',
  oily: 'oily',
  combination: 'combination',
  sensitive: 'sensitive',
  normal: 'normal',
}

const concernLabel: Record<Concern, string> = {
  aging: 'fine lines and firmness',
  pigment: 'dark spots and uneven tone',
  acne: 'congestion and blemishes',
  barrier: 'hydration and barrier repair',
  recovery: 'post-procedure recovery',
}

function gentleSkin(answers: QuizAnswers): boolean {
  return answers.skinType === 'sensitive' || answers.concern === 'recovery' || answers.concern === 'barrier'
}

function cleanserId(answers: QuizAnswers): string {
  if (answers.concern === 'recovery' || answers.skinType === 'sensitive') return 'alastin-ultra-calm-cleanser'
  if (answers.concern === 'acne' || answers.skinType === 'oily') return 'obagi-clenziderm-cleanser'
  if (answers.skinType === 'dry') return 'image-vital-c-cleanser'
  if (answers.concern === 'barrier') return 'skinceuticals-gentle-cleanser'
  return 'obagi-gentle-cleanser'
}

function gentlePeptideId(answers: QuizAnswers): string {
  return gentleSkin(answers) ? 'alastin-restorative' : 'lemieux-tgf'
}

function antioxidantId(answers: QuizAnswers): string {
  if (answers.concern === 'barrier') return 'image-ormedic-serum'
  if (gentleSkin(answers)) return gentlePeptideId(answers)
  if (answers.skinType === 'oily' || answers.skinType === 'combination') return 'obagi-professional-c'
  if (answers.concern === 'pigment' || answers.skinType === 'dry') return 'image-vital-c-serum'
  return 'skinceuticals-ce-ferulic'
}

function correctorId(answers: QuizAnswers): string {
  if (answers.concern === 'recovery') return 'alastin-nectar'
  if (answers.concern === 'pigment') return answers.skinType === 'sensitive' ? 'obagi-clear-fx' : 'skinceuticals-tnxa'
  if (answers.concern === 'acne') return 'obagi-pore-therapy'
  if (answers.concern === 'barrier') return gentlePeptideId(answers)
  if (answers.skinType === 'sensitive') return 'alastin-restorative'
  if (answers.concern === 'aging' && answers.skinType === 'dry') return 'lemieux-collagen-peptide'
  if (answers.concern === 'aging') return 'image-volulift'
  return 'obagi-elastiderm'
}

function nightId(answers: QuizAnswers): string {
  if (answers.concern === 'recovery' || answers.skinType === 'sensitive') return 'alastin-nectar'
  if (answers.concern === 'barrier') return 'alastin-restorative'
  if (
    answers.concern === 'aging' &&
    (answers.skinType === 'oily' || answers.skinType === 'combination')
  ) {
    return 'image-ageless-retinol-03'
  }
  if (answers.routine === 'essential' && answers.concern === 'aging') return 'skinceuticals-retinol'
  if (
    answers.concern === 'aging' &&
    answers.routine === 'complete' &&
    (answers.skinType === 'normal' || answers.skinType === 'dry')
  ) {
    return 'obagi-retinol-10'
  }
  return 'revision-retinol'
}

function moisturizerId(answers: QuizAnswers): string {
  if (answers.concern === 'recovery' || answers.skinType === 'sensitive') {
    return 'skinceuticals-triple-lipid'
  }
  if (answers.concern === 'barrier') return 'image-ormedic-creme'
  if (answers.concern === 'aging' && answers.skinType === 'dry') return 'image-vital-c-creme'
  if (answers.skinType === 'dry') return 'alastin-moisturizer'
  if (answers.concern === 'aging') return 'revision-dej'
  return 'alastin-moisturizer'
}

function eyeId(answers: QuizAnswers): string {
  if (answers.skinType === 'sensitive' || answers.skinType === 'oily') return 'alastin-eye'
  if (answers.skinType === 'dry') return 'skinceuticals-age-eye'
  return 'revision-dej-eye'
}

function spfId(answers: QuizAnswers): string {
  if (answers.concern === 'recovery' || answers.skinType === 'sensitive') return 'eltamd-uv-physical'
  if (answers.concern === 'acne' || answers.skinType === 'oily') return 'eltamd-uv-clear'
  if (answers.concern === 'aging') return 'revision-intellishade'
  if (answers.skinType === 'normal' || answers.skinType === 'dry') return 'image-daily-prevention-spf50'
  return 'eltamd-uv-clear'
}

function step(
  order: number,
  name: string,
  instruction: string,
  productId: string,
  why: string,
): RegimenStep {
  return { order, name, instruction, product: getItem(productId), why }
}

export function buildRegimen(answers: QuizAnswers): RegimenPlan {
  const calm = gentleSkin(answers)
  const cleanse = cleanserId(answers)
  const antioxidant = antioxidantId(answers)
  const corrector = correctorId(answers)
  const night = nightId(answers)
  const moisturizer = moisturizerId(answers)
  const spf = spfId(answers)

  const notes = [
    'This regimen is an editorial starting point, not a prescription. Patch-test new products and ask a licensed clinician if you are pregnant, nursing, or treating a skin condition.',
    'Introduce one new active at a time. Daily sunscreen is the step that protects every other result.',
  ]

  if (calm) {
    notes.unshift(
      'Because this profile is sensitive, barrier-focused, or recovering, high-strength vitamin C and retinol are held back. Add them later only if your skin stays comfortable.',
    )
  }

  if (gentleSkin(answers)) {
    notes.push(
      'Le Mieux TGF-β Booster contains fragrance, so sensitive, barrier-focused, and recovering profiles use Alastin Restorative Skin Complex instead. If you still choose the booster, patch-test first and pause it if skin stings.',
    )
  } else if (
    antioxidant === 'lemieux-tgf' ||
    corrector === 'lemieux-tgf' ||
    (answers.routine === 'complete' && answers.concern !== 'acne' && answers.concern !== 'recovery')
  ) {
    notes.push(
      'Le Mieux TGF-β Booster contains fragrance. Patch-test first if your skin is reactive.',
    )
  }

  if (answers.concern === 'recovery') {
    notes.unshift(
      'If you are in the first days after a peel, laser, or microneedling appointment, follow your clinician’s written aftercare before using even this gentler edit.',
    )
  }

  if (answers.concern === 'aging') {
    notes.push(
      'For the neck and décolleté, follow moisturizer with Revision Nectifirm Advanced or Alastin Restorative Neck Complex. Eye creams in this edit include SkinCeuticals A.G.E. Advanced Eye, Alastin Restorative Eye Complex, Revision D·E·J Eye Cream, Obagi ELASTIderm Eye Cream, and Le Mieux Eye Wrinkle Corrector.',
    )
  }

  const title = `${answers.routine === 'essential' ? 'Essential 3-step' : 'Complete 5-step'} regimen`
  const summary = `Built for ${skinLabel[answers.skinType]} skin with a focus on ${concernLabel[answers.concern]}.`

  if (answers.routine === 'essential') {
    const treatAm = corrector
    const treatPm = calm ? (answers.concern === 'recovery' ? 'lemieux-iso-cell' : corrector) : night

    return {
      title,
      summary,
      notes,
      am: [
        step(1, 'Cleanse', 'Massage onto damp skin, rinse, and pat dry.', cleanse, 'A clean surface lets the treatment step absorb evenly.'),
        step(
          2,
          'Treat',
          'Apply a thin layer and wait until the skin no longer feels wet.',
          treatAm,
          calm
            ? 'This step supports the concern without a high-strength acid or retinoid.'
            : 'Morning treatment targets the concern you named, before sunscreen.',
        ),
        step(3, 'Protect', 'Apply generously to the face, neck, and ears as the last morning step.', spf, 'Sunscreen is what keeps pigment, lines, and post-procedure marks from deepening.'),
      ],
      pm: [
        step(1, 'Cleanse', 'Remove the day, including sunscreen, then rinse well.', cleanse, 'Evening cleansing resets the skin for repair.'),
        step(
          2,
          'Treat',
          calm ? 'Mist or press the product in; do not rub recovering skin.' : 'Use a pea-sized amount on dry skin, two or three nights a week at first.',
          treatPm,
          calm ? 'Night care stays reparative while the barrier is the priority.' : 'Night is the retinoid window for lines, tone, and texture.',
        ),
        step(3, 'Moisturize', 'Smooth on as the final step to seal the routine.', moisturizer, 'Moisturizer reduces the dryness that makes people quit an active too soon.'),
      ],
    }
  }

  return {
    title,
    summary,
    notes,
    am: [
      step(1, 'Cleanse', 'Cleanse gently and pat dry. Do not chase a squeaky finish.', cleanse, 'The complete routine still begins with a cleanser matched to oil and sensitivity.'),
      step(
        2,
        'Antioxidant',
        calm ? 'Press in a hydrating peptide serum. Hold vitamin C until the barrier is calm.' : 'Apply vitamin C to dry skin and allow it to absorb.',
        antioxidant,
        calm ? 'A peptide serum stands in for vitamin C while skin is reactive.' : 'Daytime antioxidant support belongs under moisturizer and sunscreen.',
      ),
      step(3, 'Correct', 'Layer the concern treatment after the antioxidant has settled.', corrector, 'This is the step aimed at the concern you selected.'),
      step(4, 'Moisturize', 'Use a light layer. Skip only if your sunscreen is already a rich cream and skin feels comfortable.', moisturizer, 'Hydration keeps corrective products wearable.'),
      step(5, 'Protect', 'Finish with broad-spectrum sunscreen. Reapply if you are outdoors.', spf, 'No luxury routine is complete without daily UV protection.'),
    ],
    pm: [
      step(1, 'Cleanse', 'Cleanse thoroughly, especially after sunscreen or makeup.', cleanse, 'Night repair starts on clean skin.'),
      step(
        2,
        'Calm',
        'Mist or apply a recovery step, then let the skin settle.',
        answers.concern === 'acne' || answers.concern === 'recovery' || calm ? 'lemieux-iso-cell' : 'lemieux-tgf',
        'A hydrating middle step buffers the night treatment.',
      ),
      step(
        3,
        calm ? 'Repair' : 'Renew',
        calm ? 'Apply the peptide or recovery product in a thin layer.' : 'Apply retinoid to dry skin. Start slowly.',
        night,
        calm ? 'Repair replaces retinoid while sensitivity or recovery is the priority.' : 'Retinoid is the overnight corrector for lines, tone, and clarity.',
      ),
      step(4, 'Moisturize', 'Seal with moisturizer, including over retinoid if your skin runs dry.', moisturizer, 'The sandwich of moisturizer keeps the routine sustainable.'),
      answers.concern === 'aging'
        ? step(
            5,
            'Eye',
            'Press a rice-grain amount along the orbital bone. Keep it away from the lash line.',
            eyeId(answers),
            'A dedicated eye cream treats crow’s feet and crepiness that a face cream does not fully cover.',
          )
        : step(
            5,
            'Recover',
            'If skin feels tight, press a final layer of moisturizer or recovery nectar onto dry areas only.',
            answers.concern === 'recovery' ? 'alastin-nectar' : 'lemieux-iso-cell',
            'A last comfort step is useful on dry, treated, or retinoid nights.',
          ),
    ],
  }
}
