import { guides } from './guides'
import { treatmentArticles } from './treatmentArticles'

export const SITE_ORIGIN = 'https://theglamaffair.com'
export const OG_IMAGE = `${SITE_ORIGIN}/og.jpg`
export const SEO_UPDATED = '2026-12-28'

export interface Crumb {
  name: string
  path: string
}

export interface SeoRoute {
  path: string
  title: string
  description: string
  h1: string
  breadcrumbs: Crumb[]
  guideSlug?: string
  articleSlug?: string
  lastmod: string
}

const homeCrumb: Crumb = { name: 'Home', path: '/' }

function crumbs(...items: Crumb[]): Crumb[] {
  return [homeCrumb, ...items]
}

export const seoRoutes: SeoRoute[] = [
  {
    path: '/',
    title: 'The Glam Affair Luxury | Skincare & Aesthetic Treatments',
    description:
      'Explore medical-grade facial skincare, find a regimen for your skin, and discover aesthetic treatments, clinics, and specialists around the world.',
    h1: 'The Glam Affair Luxury',
    breadcrumbs: [homeCrumb],
    lastmod: '2026-12-30',
  },
  {
    path: '/medical-grade-skincare/',
    title: 'Medical-Grade Skincare Brands & Products | The Glam Affair',
    description:
      'Compare medical-grade cleansers, serums, moisturizers, and sunscreens from SkinCeuticals, Obagi, Alastin, EltaMD, Revision, and Le Mieux.',
    h1: 'Medical-grade skincare',
    breadcrumbs: crumbs({ name: 'Medical-grade skincare', path: '/medical-grade-skincare/' }),
    lastmod: '2027-01-01',
  },
  {
    path: '/regimen-finder/',
    title: 'Skincare Regimen Finder | The Glam Affair Luxury',
    description:
      'Answer a few questions about your skin and concerns to build a morning and evening skincare routine from our curated selection.',
    h1: 'Find your skincare regimen',
    breadcrumbs: crumbs({ name: 'Regimen finder', path: '/regimen-finder/' }),
    lastmod: '2026-12-30',
  },
  {
    path: '/treatments/',
    title: 'Laser, PRP & Injectable Treatments | The Glam Affair',
    description:
      'Learn how laser treatments, PRP, microneedling, and injectables differ, what recovery involves, and where to find clinics and specialists.',
    h1: 'Aesthetic treatments',
    breadcrumbs: crumbs({ name: 'Treatments', path: '/treatments/' }),
    lastmod: '2026-12-30',
  },
  {
    path: '/treatments/laser/',
    title: 'Laser Facial Treatments & Recovery | The Glam Affair',
    description:
      'Compare MOXI, BBL HEROic, PicoWay, and other laser and light treatments by purpose, typical downtime, and aftercare.',
    h1: 'Laser facial treatments',
    breadcrumbs: crumbs(
      { name: 'Treatments', path: '/treatments/' },
      { name: 'Laser treatments', path: '/treatments/laser/' },
    ),
    lastmod: '2026-12-30',
  },
  {
    path: '/treatments/prp/',
    title: 'PRP Facial, Microneedling & Hair Guide | The Glam Affair',
    description:
      'Explore PRP microneedling, under-eye PRP, and PRP hair restoration, including how each works, recovery, and questions to ask a provider.',
    h1: 'PRP treatments',
    breadcrumbs: crumbs(
      { name: 'Treatments', path: '/treatments/' },
      { name: 'PRP treatments', path: '/treatments/prp/' },
    ),
    lastmod: '2026-12-30',
  },
  {
    path: '/treatments/injectables/',
    title: 'Botox, Xeomin & Dermal Fillers Guide | The Glam Affair',
    description:
      'Compare Botox, Xeomin, dermal fillers, Sculptra, and Radiesse, and learn what to discuss with a licensed injector before treatment.',
    h1: 'Injectables and dermal fillers',
    breadcrumbs: crumbs(
      { name: 'Treatments', path: '/treatments/' },
      { name: 'Injectables', path: '/treatments/injectables/' },
    ),
    lastmod: '2026-12-30',
  },
  {
    path: '/treatment-centers/',
    title: 'Aesthetic Treatment Centers Worldwide | The Glam Affair',
    description:
      'Browse an independent directory of aesthetic treatment centers in eight countries, filtered by country, city, and treatment.',
    h1: 'Aesthetic treatment centers worldwide',
    breadcrumbs: crumbs({ name: 'Treatment centers', path: '/treatment-centers/' }),
    lastmod: '2026-12-30',
  },
  {
    path: '/doctors/',
    title: 'Cosmetic Dermatologists & Specialists | The Glam Affair',
    description:
      'Find cosmetic dermatologists and aesthetic specialists around the world, see their clinics and treatments, and visit their official profiles.',
    h1: 'Cosmetic dermatologists and aesthetic doctors',
    breadcrumbs: crumbs({ name: 'Doctors', path: '/doctors/' }),
    lastmod: '2026-12-30',
  },
  {
    path: '/guides/',
    title: 'Skincare & Aesthetic Treatment Guides | The Glam Affair',
    description:
      'Read practical guides on choosing clinical skincare, layering active ingredients, and caring for your skin after aesthetic treatments.',
    h1: 'Skincare and aesthetic treatment guides',
    breadcrumbs: crumbs({ name: 'Guides', path: '/guides/' }),
    lastmod: '2026-12-30',
  },
  ...guides.map((guide) => ({
    path: `/guides/${guide.slug}/`,
    title: guide.seoTitle,
    description: guide.seoDescription,
    h1: guide.h1,
    breadcrumbs: crumbs(
      { name: 'Guides', path: '/guides/' },
      { name: guide.h1, path: `/guides/${guide.slug}/` },
    ),
    guideSlug: guide.slug,
    lastmod: guide.dateModified,
  })),
  ...treatmentArticles.map((article) => ({
    path: article.path ?? `/treatments/${article.slug}/`,
    title: article.seoTitle,
    description: article.seoDescription,
    h1: article.h1,
    breadcrumbs:
      article.slug === 'moxi-vs-bbl'
        ? crumbs(
            { name: 'Treatments', path: '/treatments/' },
            { name: 'Laser treatments', path: '/treatments/laser/' },
            { name: article.h1, path: article.path ?? '' },
          )
        : article.slug === 'prp-facial-vs-microneedling'
          ? crumbs(
              { name: 'Treatments', path: '/treatments/' },
              { name: 'PRP treatments', path: '/treatments/prp/' },
              { name: article.h1, path: article.path ?? '' },
            )
          : crumbs(
              { name: 'Treatments', path: '/treatments/' },
              { name: 'Injectables', path: '/treatments/injectables/' },
              { name: article.h1, path: article.path ?? '' },
            ),
    articleSlug: article.slug,
    lastmod: article.dateModified,
  })),
  {
    path: '/partner/',
    title: 'List Your Aesthetic Clinic | The Glam Affair Luxury',
    description:
      'Aesthetic clinics and medspas can contact The Glam Affair Luxury to introduce their practice and inquire about a featured listing.',
    h1: 'Partner with The Glam Affair Luxury',
    breadcrumbs: crumbs({ name: 'Partner', path: '/partner/' }),
    lastmod: '2026-12-30',
  },
  {
    path: '/about/',
    title: 'About The Glam Affair Luxury | Editorial Standards',
    description:
      'Meet The Glam Affair Luxury, an independent editorial publisher owned by Jennifer Michelle Myers, and learn how we select products, clinics, and doctors.',
    h1: 'About The Glam Affair Luxury',
    breadcrumbs: crumbs({ name: 'About', path: '/about/' }),
    lastmod: '2027-01-01',
  },
  {
    path: '/bag/',
    title: 'Glam Bag | The Glam Affair Luxury',
    description:
      'Collect products from several brands in one Glam Bag, then check out on each brand or retailer site.',
    h1: 'Glam Bag',
    breadcrumbs: crumbs({ name: 'Glam Bag', path: '/bag/' }),
    lastmod: '2027-01-01',
  },
  {
    path: '/privacy/',
    title: 'Privacy Policy | The Glam Affair Luxury',
    description:
      'Read how The Glam Affair Luxury handles location searches, saved device settings, newsletter and partner forms, hosting data, email, and third-party sites.',
    h1: 'Privacy Policy',
    breadcrumbs: crumbs({ name: 'Privacy Policy', path: '/privacy/' }),
    lastmod: '2027-01-01',
  },
  {
    path: '/terms/',
    title: 'Terms of Service | The Glam Affair Luxury',
    description:
      'Read the terms for using The Glam Affair Luxury, including our medical disclaimer, affiliate disclosure, and trademark information.',
    h1: 'Terms of Service',
    breadcrumbs: crumbs({ name: 'Terms of Service', path: '/terms/' }),
    lastmod: '2027-01-01',
  },
]

export function canonicalUrl(path: string): string {
  return `${SITE_ORIGIN}${path === '/' ? '/' : path}`
}

export function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '') || '/'
  if (trimmed === '/') return '/'
  return `${trimmed}/`
}

export function seoForPath(pathname: string): SeoRoute | undefined {
  const path = normalizePath(pathname)
  return seoRoutes.find((route) => route.path === path)
}

export function organizationGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_ORIGIN}/#organization`,
        name: 'The Glam Affair Luxury',
        alternateName: 'THE GLAM AFFAIR — LUXURY AESTHETICS',
        url: `${SITE_ORIGIN}/`,
        slogan: 'Never Settle for Ordinary.',
        image: OG_IMAGE,
        description: 'The Glam Affair Luxury, owned by Jennifer Michelle Myers.',
        founder: {
          '@type': 'Person',
          name: 'Jennifer Michelle Myers',
        },
        email: 'hello@theglamaffair.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '1314 W McDermott Dr Ste 106-138',
          addressLocality: 'Allen',
          addressRegion: 'TX',
          postalCode: '75013',
          addressCountry: 'US',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          email: 'hello@theglamaffair.com',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}/#website`,
        name: 'The Glam Affair Luxury',
        url: `${SITE_ORIGIN}/`,
        inLanguage: 'en',
        publisher: {
          '@id': `${SITE_ORIGIN}/#organization`,
        },
      },
    ],
  }
}

export function breadcrumbJsonLd(route: SeoRoute) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: route.breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: canonicalUrl(crumb.path),
    })),
  }
}

export function articleJsonLd(route: SeoRoute) {
  const guide =
    guides.find((entry) => entry.slug === route.guideSlug) ??
    treatmentArticles.find((entry) => entry.slug === route.articleSlug)
  if (!guide) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: route.h1,
    description: route.description,
    image: `${SITE_ORIGIN}${guide.image}`,
    datePublished: guide.datePublished,
    dateModified: guide.dateModified,
    citation: guide.sources.map((source) => source.href),
    author: {
      '@id': `${SITE_ORIGIN}/#organization`,
    },
    publisher: {
      '@id': `${SITE_ORIGIN}/#organization`,
    },
    mainEntityOfPage: canonicalUrl(route.path),
  }
}

export function jsonLdForRoute(route: SeoRoute): unknown[] {
  if (route.path === '/') return [organizationGraph()]
  const blocks: unknown[] = [breadcrumbJsonLd(route)]
  const article = articleJsonLd(route)
  if (article) blocks.push(article)
  return blocks
}
