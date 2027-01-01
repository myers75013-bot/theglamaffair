import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react'
import { EXTERNAL_REL, SPONSORED_REL, httpsUrl, isInternalHref } from '../lib/outbound'
import { noteBuyClick } from '../lib/returnNotice'

type OutboundLinkProps = {
  href: string
  kind: 'sponsored' | 'external'
  buyNotice?: boolean
  className?: string
  children: ReactNode
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'rel' | 'target' | 'children'>

export function OutboundLink({
  href,
  kind,
  buyNotice = false,
  className,
  children,
  onClick,
  ...rest
}: OutboundLinkProps) {
  const safe = href.startsWith('/') && !href.startsWith('//') ? href : httpsUrl(href)
  if (!safe) return null

  if (isInternalHref(safe)) {
    return (
      <a className={className} href={safe} onClick={onClick} {...rest}>
        {children}
      </a>
    )
  }

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event)
    if (buyNotice) noteBuyClick()
  }

  return (
    <a
      className={className}
      href={safe}
      target="_blank"
      rel={kind === 'sponsored' ? SPONSORED_REL : EXTERNAL_REL}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </a>
  )
}
