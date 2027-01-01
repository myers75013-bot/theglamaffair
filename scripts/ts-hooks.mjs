import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export async function resolve(specifier, context, nextResolve) {
  if ((specifier.startsWith('./') || specifier.startsWith('../')) && !/\.[cm]?[jt]sx?$/.test(specifier)) {
    const parent = context.parentURL
    if (parent) {
      const candidate = new URL(`${specifier}.ts`, parent)
      if (existsSync(fileURLToPath(candidate))) return nextResolve(`${specifier}.ts`, context)
    }
  }
  return nextResolve(specifier, context)
}
