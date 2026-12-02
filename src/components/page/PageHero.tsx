import { ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

export type Crumb = {
  href: string
  label: string
}

type PageHeroProps = {
  children?: ReactNode
  /** Parent pages between "Início" and the current page. */
  crumbs?: Crumb[]
  /** Plain-text page name for the breadcrumb trail. */
  current: string
  image?: {
    alt: string
    height: number
    src: string
    width: number
  }
  intro?: ReactNode
  title: ReactNode
}

export const pageTitleClass =
  'font-display text-ink text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.04] font-light tracking-[-0.03em] text-balance'

function Breadcrumbs({
  crumbs,
  current,
}: {
  crumbs: Crumb[]
  current: string
}) {
  const trail = [{ href: '/', label: 'Início' }, ...crumbs]

  return (
    <nav aria-label="Localização" className="rise-in">
      <ol className="flex flex-wrap items-center gap-x-1.5 text-sm">
        {trail.map(({ href, label }) => (
          <li className="flex items-center gap-1.5" key={href}>
            <Link
              className="hover:text-primary inline-flex min-h-11 items-center underline-offset-4 transition-colors hover:underline"
              href={href}
            >
              {label}
            </Link>
            <ChevronRight
              aria-hidden="true"
              className="text-primary/70 size-3.5"
            />
          </li>
        ))}
        <li>
          <span aria-current="page" className="text-ink font-semibold">
            {current}
          </span>
        </li>
      </ol>
    </nav>
  )
}

const introClass =
  'rise-in text-lg leading-relaxed text-pretty [animation-delay:140ms]'

export default function PageHero({
  children,
  crumbs = [],
  current,
  image,
  intro,
  title,
}: PageHeroProps) {
  const heading = (
    <h1
      className={cn(pageTitleClass, 'rise-in mt-6 [animation-delay:60ms]')}
      id="page-title"
    >
      {title}
    </h1>
  )
  const extra = children && (
    <div className="rise-in mt-10 [animation-delay:220ms] lg:mt-14">
      {children}
    </div>
  )

  if (image) {
    return (
      <section aria-labelledby="page-title" className="overflow-x-clip">
        <div className="site-container grid gap-y-12 pt-8 pb-4 lg:grid-cols-12 lg:items-center lg:gap-x-10 lg:pt-12">
          <div className="lg:col-span-6">
            <Breadcrumbs crumbs={crumbs} current={current} />
            {heading}
            {intro && <div className={cn(introClass, 'mt-6')}>{intro}</div>}
            {extra}
          </div>

          <div className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="border-primary/35 absolute -inset-2 translate-x-2 translate-y-3 rounded-[2.25rem] border sm:-inset-4 sm:translate-x-6 sm:translate-y-6"
            />
            <div className="bg-surface rise-in relative aspect-[4/3] overflow-hidden rounded-[2rem] [animation-delay:120ms]">
              <Image
                alt={image.alt}
                className="object-cover"
                fill
                priority
                sizes="(min-width: 1390px) 680px, (min-width: 1024px) 48vw, 92vw"
                src={image.src}
              />
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="border-primary/20 absolute -top-56 -right-48 size-[30rem] rounded-full border lg:-top-72 lg:-right-40 lg:size-[40rem]"
      />
      <div className="site-container relative pt-8 pb-12 lg:pt-12 lg:pb-16">
        <Breadcrumbs crumbs={crumbs} current={current} />
        <div className="grid gap-x-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">{heading}</div>
          {intro && (
            <div
              className={cn(
                introClass,
                'mt-6 max-w-2xl lg:col-span-5 lg:col-start-8 lg:mt-0 lg:mb-2'
              )}
            >
              {intro}
            </div>
          )}
        </div>
        {extra}
      </div>
    </section>
  )
}
