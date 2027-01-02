import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const serverEntry = pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href
const { render, seoRoutes, jsonLdForRoute } = await import(serverEntry)

const template = readFileSync(join(dist, 'index.html'), 'utf8')
const assetTags = [
  ...[...template.matchAll(/<script\b[^>]*src="\/assets\/[^"]+"[^>]*>\s*<\/script>/gi)].map((match) => match[0]),
  ...[...template.matchAll(/<link\b[^>]*href="\/assets\/[^"]+"[^>]*>/gi)].map((match) => match[0]),
]

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function jsonLdScript(data) {
  return `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`
}

function pageHtml(route, body) {
  const canonical = `https://theglamaffair.com${route.path === '/' ? '/' : route.path}`
  const blocks = jsonLdForRoute(route)

  const avantLinkVerification =
    route.path === '/'
      ? `
    <!-- TEMPORARY: AvantLink verification, remove after verified -->
    <script type="text/javascript" src="https://classic.avantlink.com/affiliate_app_confirm.php?mode=js&authResponse=754be33d44dfa56805db581df2b83f08eb8be30d"></script>`
      : ''

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="mitgo-verification" content="db018ce3-e985-4c3c-be0c-949d3b5b1df5" />
    <meta name="impact-site-verification" value="93697174-ecb9-4c6d-b678-ebf2b9167b45">
    <title>${escapeHtml(route.title)}</title>
    <meta name="description" content="${escapeHtml(route.description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="${route.guideSlug || route.articleSlug ? 'article' : 'website'}" />
    <meta property="og:site_name" content="The Glam Affair Luxury" />
    <meta property="og:title" content="${escapeHtml(route.title)}" />
    <meta property="og:description" content="${escapeHtml(route.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="https://theglamaffair.com/og.jpg" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(route.title)}" />
    <meta name="twitter:description" content="${escapeHtml(route.description)}" />
    <meta name="twitter:image" content="https://theglamaffair.com/og.jpg" />
    ${blocks.map(jsonLdScript).join('\n    ')}
    ${assetTags.join('\n    ')}${avantLinkVerification}
  </head>
  <body>
    <div id="root">${body}</div>
  </body>
</html>
`
}

function outputPath(routePath) {
  if (routePath === '/') return join(dist, 'index.html')
  return join(dist, routePath.replace(/^\/|\/$/g, ''), 'index.html')
}

for (const route of seoRoutes) {
  const body = render(route.path)
  if (!body || body.includes('This page is not in the edit')) {
    throw new Error(`Prerender produced empty or missing content for ${route.path}`)
  }
  const file = outputPath(route.path)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, pageHtml(route, body))
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${seoRoutes
  .map(
    (route) => `  <url>
    <loc>https://theglamaffair.com${route.path === '/' ? '/' : route.path}</loc>
    <lastmod>${route.lastmod}</lastmod>
  </url>`,
  )
  .join('\n')}
</urlset>
`

writeFileSync(join(dist, 'sitemap.xml'), sitemap)
writeFileSync(join(root, 'public', 'sitemap.xml'), sitemap)

if (sitemap.includes('#')) {
  throw new Error('Sitemap contains a hash URL')
}

console.log(`Prerendered ${seoRoutes.length} routes`)
