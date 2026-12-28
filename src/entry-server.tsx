import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import { seoRoutes } from './data/seo.ts'

export { seoRoutes }

export function render(url: string): string {
  return renderToString(<App url={url} />)
}
