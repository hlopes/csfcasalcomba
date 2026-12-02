'use client'

import { BookOpen, ExternalLink } from 'lucide-react'
import { useEffect, useState } from 'react'

import FacebookIcon from '@/components/icons/FacebookIcon'
import { cn } from '@/lib/utils'

const links = [
  {
    href: 'https://www.facebook.com/csfcasalcomba/',
    icon: FacebookIcon,
    iconClassName: 'text-primary',
    label: 'Facebook',
  },
  {
    href: 'https://www.livroreclamacoes.pt/',
    icon: BookOpen,
    iconClassName: 'text-red-600',
    label: 'Livro de Reclamações',
  },
]

export default function ExternalLinksMenu() {
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const open = hovered || pinned

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setHovered(false)
        setPinned(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="fixed right-0 bottom-24 z-50 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2">
      <div
        className="relative"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <ul
          className={cn(
            'absolute right-0 bottom-full flex flex-col items-end gap-3 pb-3 transition-[opacity,visibility] duration-300',
            open ? 'visible opacity-100' : 'invisible opacity-0'
          )}
        >
          {links.map(({ href, icon: Icon, iconClassName, label }, index) => (
            <li
              className={cn(
                'transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
                open ? 'translate-x-0' : 'translate-x-6'
              )}
              key={label}
              style={{ transitionDelay: open ? `${index * 50}ms` : '0ms' }}
            >
              <a
                className="border-border bg-background text-ink hover:border-primary/50 dark:bg-surface flex min-h-11 items-center gap-2 rounded-lg border px-4 text-sm font-medium shadow-[0_10px_24px_-16px_rgba(31,32,51,0.4)] transition-colors"
                href={href}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Icon
                  aria-hidden="true"
                  className={cn('size-4', iconClassName)}
                />
                <span className="whitespace-nowrap">{label}</span>
                <span className="sr-only"> (abre numa nova janela)</span>
              </a>
            </li>
          ))}
        </ul>
        <button
          aria-expanded={open}
          aria-label="Links externos"
          className="bg-primary text-primary-foreground flex size-12 cursor-pointer items-center justify-center shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95"
          onClick={() => {
            if (pinned) {
              setHovered(false)
              setPinned(false)
            } else {
              setPinned(true)
            }
          }}
          type="button"
        >
          <ExternalLink
            aria-hidden="true"
            className={cn(
              'size-5 transition-transform duration-300',
              open && 'rotate-45'
            )}
          />
        </button>
      </div>
    </div>
  )
}
