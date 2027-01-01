import { useState } from 'react'
import { HeaderBagButton } from './HeaderBagButton'
import { Monogram } from './Monogram'

const links = [
  { href: '/regimen-finder/', label: 'Regimen Finder' },
  { href: '/medical-grade-skincare/', label: 'Curated Shop' },
  { href: '/treatments/', label: 'Aesthetic Treatments' },
  { href: '/treatment-centers/', label: 'Treatment Centers' },
  { href: '/doctors/', label: 'Doctors' },
  { href: '/guides/', label: 'Editorial Guides' },
  { href: '/partner/', label: 'Partner With Us' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand-lockup" href="/" onClick={() => setOpen(false)}>
          <Monogram className="brand-mark" />
          <span className="brand-text">
            <span className="brand-name">The Glam Affair</span>
            <span className="brand-sub">
              <span className="hairline" aria-hidden="true" />
              Luxury Aesthetics
              <span className="hairline" aria-hidden="true" />
            </span>
          </span>
        </a>
        <nav id="site-nav" className={open ? 'site-nav is-open' : 'site-nav'} aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header-tools">
          <HeaderBagButton />
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  )
}
