import { ChevronDown } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import type { MenuEntry } from '@/types/MenuEntry'

import { cn } from '@/lib/utils'

type MenuEntryProps = {
  menuEntry: MenuEntry
  onCloseMenu: () => void
  separated?: boolean
  variant?: 'desktop' | 'mobile'
}

const separatorClass =
  "before:bg-primary/60 before:mx-3 before:inline-block before:size-1 before:rounded-full before:align-middle before:content-[''] 2xl:before:mx-6"

export default function MenuEntry({
  menuEntry,
  onCloseMenu,
  separated = false,
  variant = 'desktop',
}: MenuEntryProps) {
  const pathUrl = usePathname()
  const [dropdownToggler, setDropdownToggler] = useState(false)
  const isMobile = variant === 'mobile'

  if (menuEntry.submenu) {
    const submenuId = `submenu-${variant}-${menuEntry.id}`
    const isActiveParent = menuEntry.submenu.some(
      (item) => item.path === pathUrl
    )

    return (
      <li
        className={cn(
          'group relative',
          !isMobile && 'flex items-center',
          !isMobile && separated && separatorClass,
          isMobile && 'border-border border-b'
        )}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            setDropdownToggler(false)
          }
        }}
      >
        <button
          aria-controls={submenuId}
          aria-expanded={dropdownToggler}
          className={cn(
            'hover:text-primary flex min-h-11 cursor-pointer items-center gap-1.5 uppercase transition-colors',
            isMobile && 'w-full justify-between py-4 normal-case',
            isActiveParent && 'text-primary'
          )}
          onClick={() => setDropdownToggler(!dropdownToggler)}
          type="button"
        >
          {menuEntry.title}
          <ChevronDown
            aria-hidden="true"
            className={cn(
              'size-4 transition-transform duration-300',
              isMobile && 'size-6',
              dropdownToggler && 'rotate-180',
              !isMobile &&
                'group-focus-within:rotate-180 group-hover:rotate-180'
            )}
          />
        </button>
        <ul
          className={cn(
            isMobile
              ? cn(
                  'flex-col gap-1 pb-4 pl-1',
                  dropdownToggler ? 'flex' : 'hidden'
                )
              : cn(
                  'bg-background border-border invisible absolute top-full left-1/2 z-10 flex w-60 -translate-x-1/2 translate-y-2 flex-col rounded-xl border p-2 opacity-0 shadow-[0_18px_40px_-18px_rgba(31,32,51,0.25)] transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 dark:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.8)]',
                  dropdownToggler && 'visible translate-y-0 opacity-100'
                )
          )}
          id={submenuId}
        >
          {menuEntry.submenu.map((item) => {
            const isActive = pathUrl === item.path

            return (
              <li key={item.id}>
                <Link
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'hover:text-primary flex min-h-11 items-center transition-colors',
                    isMobile
                      ? 'text-foreground text-xl'
                      : 'hover:bg-primary/8 rounded-lg px-4 text-base tracking-normal normal-case',
                    isActive && 'text-primary'
                  )}
                  href={item.path ?? '#'}
                  onClick={onCloseMenu}
                >
                  {item.title}
                </Link>
              </li>
            )
          })}
        </ul>
      </li>
    )
  }

  const isActive = pathUrl === menuEntry.path

  return (
    <li
      className={cn(
        !isMobile && 'flex items-center',
        !isMobile && separated && separatorClass,
        isMobile && 'border-border border-b'
      )}
    >
      <Link
        aria-current={isActive ? 'page' : undefined}
        className={cn(
          'hover:text-primary inline-flex min-h-11 items-center transition-colors',
          isMobile && 'w-full py-4',
          isActive && 'text-primary'
        )}
        href={menuEntry.path ?? '#'}
        onClick={onCloseMenu}
      >
        {menuEntry.title}
      </Link>
    </li>
  )
}
