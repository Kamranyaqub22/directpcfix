'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { callNumberForPath, type CallNumbers } from '../lib/phone'

/**
 * A click-to-call link for sitewide chrome (header, footer, mobile call bar)
 * that dials the landline on inside-M25 area pages and the mobile elsewhere.
 * With no children it shows the number itself.
 */
export function CallLink({
  numbers,
  className,
  children,
}: {
  numbers: CallNumbers
  className?: string
  children?: ReactNode
}) {
  const number = callNumberForPath(usePathname(), numbers)
  return (
    <a href={`tel:${number.e164}`} className={className}>
      {children ?? number.display}
    </a>
  )
}
