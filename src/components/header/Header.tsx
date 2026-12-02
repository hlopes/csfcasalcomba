'use client'

import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useScrollLock } from 'usehooks-ts'

import MenuEntry from '@/components/header/MenuEntry'
import ThemeToggler from '@/components/theme-toggler/ThemeToggler'
import { menuData } from '@/data/menu-data'
import { cn } from '@/lib/utils'

const CONTACT_PATH = '/contato'

const navEntries = menuData.filter((entry) => entry.path !== CONTACT_PATH)
const contactEntry = menuData.find((entry) => entry.path === CONTACT_PATH)

export default function Header() {
  const pathname = usePathname()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const [navigationOpen, setNavigationOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const { lock, unlock } = useScrollLock({
    autoLock: false,
    lockTarget: '#scrollable',
  })

  const closeMenu = useCallback(() => {
    setNavigationOpen(false)
    unlock()
  }, [unlock])

  const toggleMenu = useCallback(() => {
    if (navigationOpen) {
      unlock()
    } else {
      lock()
    }

    setNavigationOpen(!navigationOpen)
  }, [lock, navigationOpen, unlock])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia('(min-width: 1280px)').matches) {
        closeMenu()
      }
    }
    window.addEventListener('resize', onResize)

    return () => window.removeEventListener('resize', onResize)
  }, [closeMenu])

  useEffect(() => {
    if (!navigationOpen) {
      return
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu()
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => window.removeEventListener('keydown', onKeyDown)
  }, [closeMenu, navigationOpen])

  const contactActive = pathname === CONTACT_PATH

  return (
    <>
      <a className="skip-link" href="#main-content">
        Saltar para o conteúdo principal
      </a>
      <header
        className={cn(
          'bg-background/95 supports-[backdrop-filter]:bg-background/85 fixed top-0 left-0 z-40 w-full border-t-[3px] border-t-[var(--band)] backdrop-blur-md transition-shadow duration-300',
          scrolled &&
            'shadow-[0_6px_24px_-12px_rgba(31,32,51,0.18)] dark:shadow-[0_6px_24px_-12px_rgba(0,0,0,0.7)]'
        )}
      >
        <nav
          aria-label="Navegação principal"
          className="site-container flex h-[calc(var(--header-height)-3px)] items-center justify-between gap-6"
        >
          <Link
            className="text-primary group flex shrink-0 items-center gap-2.5 lg:gap-3"
            href="/"
            onClick={closeMenu}
          >
            <span
              aria-hidden="true"
              className="logo-mark h-12 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-3 lg:h-14"
            />
            <span className="font-display text-[0.6875rem] leading-[1.35] font-semibold tracking-[0.05em] uppercase max-[359px]:sr-only lg:text-[0.875rem] xl:text-[0.8125rem] 2xl:text-[0.875rem]">
              <span className="block">Centro Social da Freguesia</span>{' '}
              <span className="block">de Casal Comba</span>
            </span>
          </Link>

          <ul className="font-display text-ink hidden items-center text-[0.8125rem] font-normal tracking-[0.08em] whitespace-nowrap uppercase xl:flex 2xl:tracking-[0.12em]">
            {navEntries.map((menuItem, index) => (
              <MenuEntry
                key={menuItem.id}
                menuEntry={menuItem}
                onCloseMenu={closeMenu}
                separated={index > 0}
              />
            ))}
          </ul>

          <div className="flex items-center gap-2 lg:gap-4">
            {contactEntry && (
              <Link
                aria-current={contactActive ? 'page' : undefined}
                className={cn(
                  'font-display text-ink group hidden min-h-11 items-center gap-1.5 text-[0.8125rem] font-semibold tracking-[0.08em] whitespace-nowrap uppercase xl:inline-flex 2xl:tracking-[0.12em]',
                  contactActive && 'text-primary'
                )}
                href={contactEntry.path ?? CONTACT_PATH}
              >
                <span className="decoration-primary underline decoration-2 underline-offset-[0.6em] transition-[text-underline-offset] duration-300 group-hover:underline-offset-[0.35em]">
                  {contactEntry.title}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="text-primary size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            )}
            <ThemeToggler />
            <button
              aria-controls="mobile-navigation"
              aria-expanded={navigationOpen}
              aria-label={navigationOpen ? 'Fechar menu' : 'Abrir menu'}
              className="font-display text-ink flex min-h-11 cursor-pointer items-center gap-3 pl-2 text-[0.8125rem] font-semibold tracking-[0.12em] uppercase xl:hidden"
              onClick={toggleMenu}
              ref={toggleRef}
              type="button"
            >
              <span aria-hidden="true">
                {navigationOpen ? 'Fechar' : 'Menu'}
              </span>
              <span aria-hidden="true" className="relative block h-3 w-6">
                <span
                  className={cn(
                    'bg-ink absolute left-0 h-0.5 w-full transition-transform duration-300',
                    navigationOpen ? 'top-[5px] rotate-45' : 'top-0'
                  )}
                />
                <span
                  className={cn(
                    'bg-ink absolute left-0 h-0.5 transition-all duration-300',
                    navigationOpen
                      ? 'top-[5px] w-full -rotate-45'
                      : 'top-[10px] w-2/3'
                  )}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {navigationOpen && (
        <div
          className="bg-background fixed inset-x-0 top-[var(--header-height)] bottom-0 z-30 overflow-y-auto xl:hidden"
          id="mobile-navigation"
        >
          <div className="site-container flex min-h-full flex-col pt-6 pb-10">
            <ul className="font-display text-ink flex flex-col text-[1.75rem] leading-tight font-light">
              {menuData.map((menuItem) => (
                <MenuEntry
                  key={menuItem.id}
                  menuEntry={menuItem}
                  onCloseMenu={closeMenu}
                  variant="mobile"
                />
              ))}
            </ul>
            <p className="text-foreground mt-auto pt-10 text-sm">
              Rua da Portela, nº16 · 3050-151 Casal Comba
            </p>
          </div>
        </div>
      )}
    </>
  )
}
