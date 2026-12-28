import { guides } from './guides'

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
  },
  {
    path: '/medical-grade-skincare/',
    title: 'Medical-Grade Skincare Brands & Products | The Glam Affair',
    description:
      'Compare medical-grade cleansers, serums, moisturizers, and sunscreens from SkinCeuticals, Obagi, Alastin, EltaMD, Revision, and Le Mieux.',
    h1: 'Medical-grade skincare',
    breadcrumbs: crumbs({ name: 'Medical-grade skincare', path: '/medical-grade-skincare/' }),
  },
  {
    path: '/regimen-finder/',
    title: 'Skincare Regimen Finder | The Glam Affair Luxury',
    description:
      'Answer a few questions about your skin and concerns to build a morning and evening skincare routine from our curated selection.',
    h1: 'Find your skincare regimen',
    breadcrumbs: crumbs({ name: 'Regimen finder', path: '/regimen-finder/' }),
  },
  {
    path: '/treatments/',
    title: 'Laser, PRP & Injectable Treatments | The Glam Affair',
    description:
      'Learn how laser treatments, PRP, microneedling, and injectables differ, what recovery involves, and where to find clinics and specialists.',
    h1: 'Aesthetic treatments',
    breadcrumbs: crumbs({ name: 'Treatments', path: '/treatments/' }),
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
  },
  {
    path: '/treatment-centers/',
    title: 'Aesthetic Treatment Centers Worldwide | The Glam Affair',
    description:
      'Browse an independent directory of aesthetic treatment centers in eight countries, filtered by country, city, and treatment.',
    h1: 'Aesthetic treatment centers worldwide',
    breadcrumbs: crumbs({ name: 'Treatment centers', path: '/treatment-centers/' }),
  },
  {
    path: '/doctors/',
    title: 'Cosmetic Dermatologists & Specialists | The Glam Affair',
    description:
      'Find cosmetic dermatologists and aesthetic specialists around the world, see their clinics and treatments, and visit their official profiles.',
    h1: 'Cosmetic dermatologists and aesthetic doctors',
    breadcrumbs: crumbs({ name: 'Doctors', path: '/doctors/' }),
  },
  {
    path: '/guides/',
    title: 'Skincare & Aesthetic Treatment Guides | The Glam Affair',
    description:
      'Read practical guides on choosing clinical skincare, layering active ingredients, and caring for your skin after aesthetic treatments.',
    h1: 'Skincare and aesthetic treatment guides',
    breadcrumbs: crumbs({ name: 'Guides', path: '/guides/' }),
  },
  ...guides.map((guide) => ({
    path: `/guides/${guide.slug}/`,
    title:
      guide.slug === 'medical-grade-vs-drugstore-skincare'
        ? 'Medical-Grade vs. Drugstore Skincare: Is It Worth It?'
        : guide.slug === 'skincare-after-laser-treatment'
          ? 'Skincare After Laser Treatment: Recovery Guide'
          : 'How to Layer Vitamin C, Peptides & Retinol',
    description:
      guide.slug === 'medical-grade-vs-drugstore-skincare'
        ? 'Learn what medical-grade skincare means, how it compares with drugstore products, and how to choose products based on ingredients and skin concerns.'
        : guide.slug === 'skincare-after-laser-treatment'
          ? 'Learn how to care for your skin after a laser, peel, or microneedling session, and when to ask your provider about restarting active ingredients.'
          : 'Follow a simple morning and evening order for vitamin C, peptides, retinol, moisturizer, and sunscreen, with tips for sensitive skin.',
    h1:
      guide.slug === 'medical-grade-vs-drugstore-skincare'
        ? 'Medical-grade vs. drugstore skincare'
        : guide.slug === 'skincare-after-laser-treatment'
          ? 'Skincare after laser, peel, or microneedling treatment'
          : 'How to layer vitamin C, peptides, and retinol',
    breadcrumbs: crumbs(
      { name: 'Guides', path: '/guides/' },
      { name: guide.title, path: `/guides/${guide.slug}/` },
    ),
    guideSlug: guide.slug,
  })),
  {
    path: '/partner/',
    title: 'List Your Aesthetic Clinic | The Glam Affair Luxury',
    description:
      'Aesthetic clinics and medspas can contact The Glam Affair Luxury to introduce their practice and inquire about a featured listing.',
    h1: 'Partner with The Glam Affair Luxury',
    breadcrumbs: crumbs({ name: 'Partner', path: '/partner/' }),
  },
  {
    path: '/about/',
    title: 'About The Glam Affair Luxury | Editorial Standards',
    description:
      'Meet The Glam Affair Luxury, an independent editorial publisher owned by Jennifer Michelle Myers, and learn how we select products, clinics, and doctors.',
    h1: 'About The Glam Affair Luxury',
    breadcrumbs: crumbs({ name: 'About', path: '/about/' }),
  },
  {
    path: '/privacy/',
    title: 'Privacy Policy | The Glam Affair Luxury',
    description:
      'Read how The Glam Affair Luxury handles location searches, browser storage, hosting data, email, and information shared with third-party sites.',
    h1: 'Privacy Policy',
    breadcrumbs: crumbs({ name: 'Privacy Policy', path: '/privacy/' }),
  },
  {
    path: '/terms/',
    title: 'Terms of Service | The Glam Affair Luxury',
    description:
      'Read the terms for using The Glam Affair Luxury, including our medical disclaimer, affiliate disclosure, and trademark information.',
    h1: 'Terms of Service',
    breadcrumbs: crumbs({ name: 'Terms of Service', path: '/terms/' }),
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
  const guide = guides.find((entry) => entry.slug === route.guideSlug)
  if (!guide) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: route.h1,
    image: `${SITE_ORIGIN}${guide.image}`,
    datePublished: guide.datePublished,
    dateModified: guide.dateModified,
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
