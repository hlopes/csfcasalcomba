import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type TextLinkProps = {
  children: ReactNode
  className?: string
  external?: boolean
  href: string
  tone?: 'ink' | 'primary'
}

export default function TextLink({
  children,
  className,
  external = false,
  href,
  tone = 'primary',
}: TextLinkProps) {
  const Icon = external ? ArrowUpRight : ArrowRight
  const classes = cn(
    'group inline-flex min-h-11 items-center gap-2 font-semibold transition-colors',
    tone === 'primary' ? 'text-primary' : 'text-ink hover:text-primary',
    className
  )
  const content = (
    <>
      <span className="underline decoration-1 underline-offset-4 group-hover:decoration-2">
        {children}
      </span>
      <Icon
        aria-hidden="true"
        className={cn(
          'size-4 transition-transform duration-300',
          external
            ? 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
            : 'group-hover:translate-x-1'
        )}
      />
    </>
  )

  if (external) {
    return (
      <a
        className={classes}
        href={href}
        rel="noopener noreferrer"
        target="_blank"
      >
        {content}
        <span className="sr-only">(abre numa nova janela)</span>
      </a>
    )
  }

  return (
    <Link className={classes} href={href}>
      {content}
    </Link>
  )
}
