import {
  CONCERNS as CONCERN_OPTIONS,
  SKIN_TYPES as SKIN_TYPE_OPTIONS,
  type Concern,
  type SkinType,
} from '../data/affiliates'
import { SITE_ORIGIN } from './outbound'
import type { QuizAnswers, RegimenPlan, RoutineLength } from './regimen'

const SKIN_TYPES: SkinType[] = ['dry', 'oily', 'combination', 'sensitive', 'normal']
const CONCERNS: Concern[] = ['aging', 'pigment', 'acne', 'barrier', 'recovery']
const ROUTINES: RoutineLength[] = ['essential', 'complete']

const TOKEN = /^[a-z]+$/

export function encodeRoutine(answers: QuizAnswers): string {
  return `${answers.skinType}.${answers.concern}.${answers.routine}`
}

export function decodeRoutine(raw: string | null | undefined): QuizAnswers | null {
  if (!raw || raw.length > 40) return null
  const parts = raw.split('.')
  if (parts.length !== 3) return null
  const [skinType, concern, routine] = parts
  if (!TOKEN.test(skinType) || !TOKEN.test(concern) || !TOKEN.test(routine)) return null
  if (!SKIN_TYPES.includes(skinType as SkinType)) return null
  if (!CONCERNS.includes(concern as Concern)) return null
  if (!ROUTINES.includes(routine as RoutineLength)) return null
  return {
    skinType: skinType as SkinType,
    concern: concern as Concern,
    routine: routine as RoutineLength,
  }
}

export function readRoutineParam(search: string): QuizAnswers | null {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search)
  return decodeRoutine(params.get('r'))
}

export function routinePath(answers: QuizAnswers): string {
  return `/regimen-finder/?r=${encodeRoutine(answers)}`
}

export function routineAbsoluteUrl(answers: QuizAnswers): string {
  return `${SITE_ORIGIN}${routinePath(answers)}`
}

function chosenLabel(options: { id: string; label: string }[], id: string): string {
  return options.find((option) => option.id === id)?.label ?? id
}

export function routineSummary(answers: QuizAnswers, plan: RegimenPlan): string {
  const lines = [
    `Skin type: ${chosenLabel(SKIN_TYPE_OPTIONS, answers.skinType)}`,
    `Concern: ${chosenLabel(CONCERN_OPTIONS, answers.concern)}`,
    'Morning',
  ]
  for (const step of plan.am) {
    lines.push(`${step.order}. ${step.name}: ${step.product.brand} ${step.product.name}`)
  }
  lines.push('Evening')
  for (const step of plan.pm) {
    lines.push(`${step.order}. ${step.name}: ${step.product.brand} ${step.product.name}`)
  }
  const text = lines
    .join('\n')
    .replace(/<[^>]*>/g, '')
    .replace(/https?:\/\/\S+/gi, '')
    .replace(/[ \t]+\n/g, '\n')
    .trim()
  return text.length > 1500 ? text.slice(0, 1500) : text
}
