'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/** Blocks inside each section's container fade in as they scroll into view. */
const SECTION_SELECTOR =
  'main > .site-container:not(:first-child), main > :not(:first-child) .site-container'
const STAGGER_MS = 90
const MAX_STAGGER_STEPS = 4

function collect(parent: Element, targets: HTMLElement[], tall: number) {
  Array.from(parent.children).forEach((child) => {
    if (!(child instanceof HTMLElement)) {
      return
    }

    // Lists reveal item by item so grids and rows cascade gently.
    if (child.tagName === 'UL' || child.tagName === 'OL') {
      Array.from(child.children).forEach((item, index) => {
        if (item instanceof HTMLElement) {
          item.style.setProperty(
            '--reveal-delay',
            `${(index % MAX_STAGGER_STEPS) * STAGGER_MS}ms`
          )
          targets.push(item)
        }
      })

      return
    }

    // Blocks taller than the screen reveal piece by piece instead of at once.
    if (child.children.length > 1 && child.offsetHeight > tall) {
      collect(child, targets, tall)

      return
    }

    targets.push(child)
  })
}

function collectTargets(): HTMLElement[] {
  const targets: HTMLElement[] = []
  const tall = window.innerHeight * 0.9

  document
    .querySelectorAll(SECTION_SELECTOR)
    .forEach((box) => collect(box, targets, tall))

  return targets
}

export default function ScrollReveal() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    let pending: HTMLElement[] = []
    let ticking = false

    // Reveal everything whose top has crossed 92% of the viewport, including
    // blocks skipped past by a fast scroll or an anchor jump.
    const check = () => {
      ticking = false
      const line = window.innerHeight * 0.92

      pending = pending.filter((element) => {
        if (element.getBoundingClientRect().top < line) {
          element.setAttribute('data-revealed', '')

          return false
        }

        return true
      })

      if (pending.length === 0) {
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('resize', onScroll)
      }
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(check)
      }
    }

    const frame = requestAnimationFrame(() => {
      const fold = window.innerHeight

      collectTargets().forEach((element) => {
        // Content already on screen stays put; only what lies below fades in.
        if (element.getBoundingClientRect().top < fold) {
          element.removeAttribute('data-reveal')

          return
        }

        element.setAttribute('data-reveal', '')
        pending.push(element)
      })

      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onScroll, { passive: true })
    })

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

  return null
}
