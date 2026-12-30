import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import { jsonLdForRoute, seoRoutes } from './data/seo.ts'

export { jsonLdForRoute, seoRoutes }

export function render(url: string): string {
  return renderToString(<App url={url} />)
}
